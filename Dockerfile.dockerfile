# 1. Start from the base image
FROM node:20.12.0-alpine

# 2. Set the working directory
WORKDIR /usr/src/app

# 3. Copy dependency files
COPY package*.json ./

# 4. Install dependencies (including PM2)
RUN npm install

# 5. Copy the rest of your application code
COPY . .

# 6. Expose the port
EXPOSE 8080

# 7. Define the command to run your app with PM2
# pm2-runtime is the official command for running PM2 inside Docker
CMD [ "pm2-runtime", "start", "ecosystem.config.js" ]