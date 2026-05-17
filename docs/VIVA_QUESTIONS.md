# Viva Questions

## What is DevOps?

DevOps is a combination of development and operations practices. It helps teams build, test, deploy, and monitor software faster through automation and collaboration.

## Why did you choose this project?

This project is simple enough for beginners but includes real DevOps practices such as Git, Docker, CI/CD, cloud deployment, and Nginx reverse proxy setup.

## What is CI/CD?

CI/CD means Continuous Integration and Continuous Deployment. It automatically checks, builds, and deploys software whenever code changes are pushed.

## What is Docker?

Docker is a containerization platform. It packages an application with its dependencies so the app can run the same way on different machines.

## Why use Docker Compose?

Docker Compose runs multiple containers together. In this project, it runs the Node.js app and MongoDB database with one command.

## What is MongoDB?

MongoDB is a NoSQL database. It stores data in document format, which works well with JavaScript applications.

## What is Express.js?

Express.js is a Node.js framework used to create APIs and backend servers.

## What is GitHub Actions?

GitHub Actions is a CI/CD tool provided by GitHub. It runs automated workflows when code is pushed to the repository.

## What is AWS EC2?

AWS EC2 is a cloud virtual server. We use it to host and run the application on the internet.

## What is Nginx?

Nginx is a web server and reverse proxy. In this project, it forwards user traffic from port 80 to the Node.js app running on port 5000.

## Explain the project flow.

The user opens the website, fills the attendance form, and submits it. The frontend sends the data to the Express API. The API stores the data in MongoDB. Admin records are fetched from MongoDB and displayed on the frontend.

## What happens when code is pushed to GitHub?

GitHub Actions starts automatically. It installs dependencies, runs checks, builds the Docker image, and deploys the latest code to AWS EC2.
