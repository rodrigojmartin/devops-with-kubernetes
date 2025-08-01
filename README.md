# DevOps with Kubernetes

This workspace contains projects related to DevOps and containerization learning.

## Projects

### output_log_app/
A TypeScript Node.js application that demonstrates basic logging patterns:
- Generates a random UUID string on startup
- Outputs the string with timestamps every 5 seconds
- Built with TypeScript for type safety
- Includes graceful shutdown handling
- **Dockerized** for containerized deployment

To run the output log app:
```bash
cd output_log_app
npm install
npm run dev
```

To build and run with Docker:
```bash
cd output_log_app
docker build -t output-log-app:latest .
docker run output-log-app:latest
```

## Workspace Structure

```
devops-with-kubernetes/
├── .github/
│   └── copilot-instructions.md    # Copilot workspace instructions
├── .vscode/
│   └── tasks.json                 # VS Code task configurations
├── output_log_app/                # Random string logging application
│   ├── src/
│   │   └── index.ts              # Main application logic
│   ├── Dockerfile                # Docker container configuration
│   ├── build-and-push.sh         # Docker Hub deployment script
│   ├── package.json              # Project dependencies
│   ├── tsconfig.json             # TypeScript configuration
│   └── README.md                 # Project-specific documentation
└── README.md                     # This file
```

## Getting Started

1. Navigate to the specific project directory
2. Install dependencies with `npm install`
3. Run the project using the available npm scripts
4. Or build and run with Docker for containerized execution

Each project contains its own README with specific instructions and requirements.