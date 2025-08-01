# Use the official Node.js runtime as base image
FROM node:20-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install all dependencies (including dev dependencies for building)
RUN npm ci

# Copy the source code
COPY src/ ./src/
COPY tsconfig.json ./

# Build the application
RUN npm run build

# Remove dev dependencies and keep only production dependencies
RUN npm prune --production

# Remove source files and keep only the built application
RUN rm -rf src/ tsconfig.json

# Create a non-root user to run the application
RUN addgroup -g 1001 -S nodejs && \
    adduser -S appuser -u 1001

# Change ownership of the app directory to the nodejs user
RUN chown -R appuser:nodejs /app
USER appuser

# Expose the port (though this app doesn't use HTTP, it's good practice)
EXPOSE 3000

# Command to run the application
CMD ["npm", "start"]
