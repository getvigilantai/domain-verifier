module.exports = {
  apps: [
    {
      name: "domain-verify-api",
      script: "app.js",
      // --- PM2 Watch & Restart Settings ---
      watch: true, // Enable watching
      ignore_watch: ["node_modules"], // Don't watch node_modules
      watch_options: {
        followSymlinks: false,
        usePolling: true, // Essential for network file systems
        interval: 500, // Poll every 500ms
      },
      // Add a delay between file change detection and restart
      watch_delay: 2000,
    },
  ],
};
