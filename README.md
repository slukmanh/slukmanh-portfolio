# Sayyid Lukmanul Hakeem — Cloud & DevOps Portfolio

Lightweight, pure-static portfolio & resume site built for AWS Cloud Resume Challenge deployment (S3 + CloudFront + Route 53 + API Gateway + Lambda + DynamoDB).

## Structure

- `frontend/` — Pure static HTML, CSS, optimized WebP images, self-hosted WOFF2 fonts, and vanilla JS (`index.html`, `style.css`, `script.js`). No runtime frameworks or `node_modules` required.
- `backend/` — Serverless visitor counter API (AWS Lambda + DynamoDB + API Gateway / IaC) to be added in the backend phase.

## Local Preview

Open `frontend/index.html` directly in your browser, or serve locally:

```bash
python3 -m http.server 8080 --directory frontend
```
