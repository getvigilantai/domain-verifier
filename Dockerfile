# 1. Start from the base image you already have
FROM node:20.12.0-alpine

# 2. Set the working directory inside the container
WORKDIR /usr/src/app

# 3. Copy the dependency file first (for better caching)
COPY package*.json ./

# 4. Install the application dependencies
RUN npm install

# 5. Copy the rest of your application code
COPY . .

# 6. Expose the port the app runs on
EXPOSE 8080

# 7. Define the command to run your app
CMD [ "node", "app.js" ]