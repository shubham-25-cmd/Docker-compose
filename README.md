# Dockerized Full Stack Application

This is a full-stack application built using:

- React + Vite (Frontend)
- Express.js (Backend)
- Docker & Docker Compose

The project demonstrates frontend-backend integration using Axios and Vite Proxy inside Docker containers.

---

# Project Structure

```bash
Docker-Compose/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── Frontend/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
│
└── docker-compose.yml
```

---

# Features

- React frontend using Vite
- Express backend API
- Dockerized frontend and backend
- Docker Compose multi-container setup
- Hot reloading with Nodemon
- Axios API integration
- Vite proxy configuration
- Volume mounting for development

---

# Technologies Used

## Frontend
- React
- Vite
- Axios

## Backend
- Node.js
- Express.js
- Morgan

## DevOps
- Docker
- Docker Compose

---

# API Endpoint

## Get Products

```http
GET /api/products
```

### Response

```json
{
  "products": [
    {
      "id": 1,
      "name": "Product 1",
      "price": 10.99
    },
    {
      "id": 2,
      "name": "Product 2",
      "price": 19.99
    }
  ]
}
```

---

# Docker Setup

## Build and Run Containers

```bash
docker compose up --build
```

---

# Frontend URL

```bash
http://localhost:5173
```

# Backend URL

```bash
http://localhost:3000
```

---

# Vite Proxy Configuration

Frontend requests starting with `/api` are proxied to the backend container.

```js
server: {
  host: '0.0.0.0',
  proxy: {
    '/api': {
      target: 'http://backend:3000',
      changeOrigin: true,
      secure: false,
    }
  }
}
```

---

# Installation Without Docker

## Backend

```bash
cd Backend
npm install
npm run dev
```

## Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

# Ignore Files

The following files are ignored using `.gitignore`:

```bash
node_modules
dist
.env
```

---

# Learning Concepts Covered

- REST APIs
- React Hooks
- Axios API Calls
- Express Routing
- Docker Containers
- Docker Compose
- Volume Mounting
- Proxy Servers
- Container Networking

---

# Author

Shubham Kumar