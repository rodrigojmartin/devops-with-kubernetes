#!/bin/bash

# Docker Hub Build and Push Script for Output Log App
set -e

# Configuration
DOCKER_USERNAME="${DOCKER_USERNAME:-your-dockerhub-username}"
IMAGE_NAME="output-log-app"
TAG="${TAG:-latest}"
FULL_IMAGE_NAME="${DOCKER_USERNAME}/${IMAGE_NAME}:${TAG}"

echo "🐳 Building Docker image: ${FULL_IMAGE_NAME}"

# Build the Docker image
docker build -t "${FULL_IMAGE_NAME}" .

echo "✅ Docker image built successfully!"

# Check if user is logged in to Docker Hub
if ! docker info | grep -q "Username:"; then
    echo "📝 Please log in to Docker Hub first:"
    echo "   docker login"
    exit 1
fi

echo "🚀 Pushing image to Docker Hub: ${FULL_IMAGE_NAME}"

# Push the image to Docker Hub
docker push "${FULL_IMAGE_NAME}"

echo "✅ Image pushed successfully to Docker Hub!"
echo ""
echo "📋 Image details:"
echo "  Repository: ${DOCKER_USERNAME}/${IMAGE_NAME}"
echo "  Tag: ${TAG}"
echo "  Full name: ${FULL_IMAGE_NAME}"
echo ""
echo "🔗 To use this image:"
echo "  docker pull ${FULL_IMAGE_NAME}"
echo "  docker run ${FULL_IMAGE_NAME}"
