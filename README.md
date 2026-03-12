# Revest Assignment – Microservice Architecture

## Overview

This project demonstrates a **Microservice-based backend architecture using NestJS** and a **dynamic frontend built with Next.js + TypeScript**.

The backend contains two microservices:

* **Product Service** – manages product CRUD operations.
* **Order Service** – manages order creation and retrieval.

Both services communicate using **gRPC**, simulating real-world microservice communication.

The frontend demonstrates **dynamic form generation using JSON configuration**.

---

# Architecture

Frontend (Next.js + Typescript + Material UI)
│
│ REST API
▼
Order Service (NestJS)
│
│ gRPC Communication
▼
Product Service (NestJS)
│
▼
MongoDB

---

# Tech Stack

## Backend

* NestJS
* gRPC Microservices
* MongoDB + Mongoose
* TypeScript
* Class Validator

## Frontend

* Next.js
* TypeScript
* React Hook Form
* Material UI

---

# Backend Services

## Product Service

Handles product management.

### Features

* Create product
* Update product
* Delete product
* Get products
* gRPC endpoint for product lookup

### Example Product Schema

```
{
  name: string
  price: number
  description: string
  stock: number
}
```

---

## Order Service

Handles order management.

### Features

* Create order
* Fetch orders
* Fetch orders with product details

The Order Service communicates with Product Service via **gRPC** to retrieve product information.

### Example Order Schema

```
{
  productId: string
  quantity: number
  totalPrice: number
}
```

---

# Frontend

The frontend renders **dynamic form components based on JSON configuration**.

Example JSON configuration:

```
{
 "name": "Full Name",
 "fieldType": "TEXT",
 "required": true
}
```

Supported field types:

* TEXT
* LIST
* RADIO

If the JSON changes, the UI automatically adapts.

Example:

* TEXT → Input field
* LIST → Dropdown
* RADIO → Radio buttons

---

# Installation

## Clone Repository

```
git clone https://github.com/aminul070304/revest.git
cd revest
```

---

# Backend Setup

Install dependencies for each service.

### Product Service

```
cd backend/product-service
npm install
npm run start
```

### Order Service

```
cd backend/order-service
npm install
npm run start
```

---

# Frontend Setup

```
cd frontend
npm install
npm run dev
```

Application runs on:

```
http://localhost:3000
```

---

# Example APIs

## Create Product

```
POST /products
```

Body:

```
{
 "name": "Laptop",
 "price": 1200
}
```

---

## Create Order

```
POST /orders
```

Body:

```
{
 "productId": "PRODUCT_ID",
 "quantity": 2
}
```

---

## Get Orders

```
GET /orders
```

Returns orders along with associated product information.

---

# Key Features

* Microservice architecture
* gRPC inter-service communication
* Dynamic UI rendering from JSON
* Form validation using React Hook Form
* Clean modular NestJS structure

---

# Future Improvements

* API Gateway
* Authentication (JWT)
* Dockerized services
* Kubernetes deployment

---

# Author

Assignment Submission – Revest Technical Assessment
