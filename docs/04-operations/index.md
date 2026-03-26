# Operations Guide

## Building
To create a production build:
```bash
npm run build
```
Output is generated in `build/`.

## Deployment
-   **Static Hosting**: The `build/` folder can be served by Nginx, S3/CloudFront, or any static host.
-   **Docker**: (If applicable) Build the container using the provided `Dockerfile`.
