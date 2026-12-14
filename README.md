
# DevOps Task 2: Jenkins CI/CD Pipeline

## Project Overview
This project demonstrates a simple CI/CD pipeline using Jenkins and Docker. It automates the building, testing, and deployment of a Node.js application.

## Tools and Technologies
- Jenkins
- Docker
- Node.js
- Git and GitHub
- GitHub Codespaces

## Application
A simple Node.js web application that displays:

- Welcome to My DevOps Project!
- Application successfully deployed!
- CI/CD Pipeline using Jenkins and Docker

## Jenkins Pipeline Stages

1. **Checkout SCM:** Retrieves source code from GitHub.
2. **Build:** Builds the Docker image.
3. **Test:** Runs the application test.
4. **Deploy:** Deploys the application using Docker.
5. **Post Actions:** Displays the pipeline result.

## How to Run Locally

Build Docker image:

```bash
docker build -t my-devops-app .
```

Run the application:

```bash
docker run -d -p 3000:3000 my-devops-app
```

Open http://localhost:3000

## Jenkins Configuration

- Job Name: DevOps-Task-2-Pipeline
- Pipeline Definition: Pipeline script from SCM
- SCM: Git
- Branch: main
- Script Path: Jenkinsfile

## Execution Result

The Jenkins pipeline completed successfully.

All stages passed:
- Checkout SCM
- Build
- Test
- Deploy
- Post Actions

## Repository
https://github.com/pratikmpawar26-sketch/DevOps-Task-2-Jenkins
