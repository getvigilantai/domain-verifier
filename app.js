// This line must be at the very top
require("dotenv").config();

const express = require("express");
const path = require("path");
const dns = require("dns");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;

// --- Middleware ---

// 1. Security: Apply helmet, but configure CSP for our HTTP-only environment.
// We are telling helmet to NOT send the 'upgrade-insecure-requests' directive.
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "upgrade-insecure-requests": null, // This is the critical change
      },
    },
  })
);

// 2. Security: Apply rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again after 15 minutes." },
});
app.use(limiter);

// 3. Enable CORS for all routes
app.use(cors());

// 4. Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// --- API Endpoints ---
app.get("/verify", (req, res) => {
  const domain = req.query.domain;

  if (!domain) {
    return res.status(400).json({
      error: "Bad Request",
      message:
        "A domain must be provided via a query parameter. Example: /verify?domain=google.com",
    });
  }

  dns.lookup(domain, (err, address, family) => {
    if (err) {
      return res.status(404).json({
        status: "invalid",
        domain: domain,
        message: "Domain does not appear to exist or could not be looked up.",
      });
    }

    res.status(200).json({
      status: "valid",
      domain: domain,
      ip_address: address,
      ip_family: family === 4 ? "IPv4" : "IPv6",
    });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Node.js server is running on port ${PORT}`);
  console.log("server_started");
});
