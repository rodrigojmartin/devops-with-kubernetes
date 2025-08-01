# Random String App

A TypeScript application that generates a random UUID string on startup and outputs it with a timestamp every 5 seconds.

## Features

- Generates a unique UUID string on application startup
- Stores the string in memory
- Outputs the string with an ISO timestamp every 5 seconds
- Graceful shutdown handling (SIGINT/SIGTERM)
- Built with TypeScript for type safety

## Prerequisites

- Node.js (version 14 or higher)
- npm

## Installation

```bash
npm install
```

## Docker

### Building the Docker Image

```bash
# Build locally
docker build -t output-log-app:latest .

# Run locally
docker run output-log-app:latest
```

### Pushing to Docker Hub

1. **Set your Docker Hub username:**

   ```bash
   export DOCKER_USERNAME=your-dockerhub-username
   ```

2. **Login to Docker Hub:**

   ```bash
   docker login
   ```

3. **Build and push using the script:**

   ```bash
   ./build-and-push.sh
   ```

   Or manually:

   ```bash
   docker build -t $DOCKER_USERNAME/output-log-app:latest .
   docker push $DOCKER_USERNAME/output-log-app:latest
   ```

## Usage

### Development Mode (with TypeScript compilation on-the-fly)

```bash
npm run dev
```

### Production Mode

```bash
# Build the application
npm run build

# Run the built application
npm start
```

## Example Output

```text
Application started. Generated random string: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
Started outputting random string every 5 seconds...
2020-03-30T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
2020-03-30T12:15:22.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
2020-03-30T12:15:27.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
```

## Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled application
- `npm run dev` - Run in development mode with ts-node
- `npm run clean` - Remove compiled files
- `npm run rebuild` - Clean and build

## Project Structure

```text
├── src/
│   └── index.ts          # Main application file
├── dist/                 # Compiled JavaScript (generated)
├── Dockerfile            # Docker container configuration
├── .dockerignore         # Docker build ignore rules
├── build-and-push.sh     # Docker Hub deployment script
├── package.json          # Project configuration
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Stopping the Application

Press `Ctrl+C` to gracefully stop the application.
