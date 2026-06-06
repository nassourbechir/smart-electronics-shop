# Smart Electronics Shop – E-Commerce Web Application

## Student Information

**Student Name:** Nassour Bechir Souleyman  
**Registration Number:** 23817/2024  
**Course:** EWA408510 – E-Commerce and Web Application  
**Academic Year:** 2025-2026  

## Project Description

Smart Electronics Shop is a modern e-commerce web application designed for a local electronics business in Rwanda. The system allows customers to browse electronics products, view product categories, add products to a shopping cart, update cart quantities, checkout, and receive order confirmation.

The application includes a responsive user interface, product browsing, shopping cart, checkout process, Docker support, and CI/CD pipeline.

The project was developed as a final project for the E-Commerce and Web Application course.

## Main Features

- Responsive homepage
- Product listing
- Product categories
- Shopping cart
- Add and remove products
- Update product quantities
- Checkout form
- Order confirmation page
- Analytics dashboard
- About page
- REST API using Node.js and Express
- Database script using PostgreSQL
- Docker containerization
- GitHub Actions CI/CD pipeline

## Technologies Used

- HTML
- Tailwind CSS
- JavaScript
- Node.js
- Express.js
- PostgreSQL
- Docker
- GitHub
- GitHub Actions

## Project Structure

```text
smart-electronics-shop
│
├── backend
│   ├── routes
│   │   ├── analytics.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── products.js
│   ├── database.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── index.html
│   ├── products.html
│   ├── cart.html
│   ├── checkout.html
│   ├── confirmation.html
│   ├── dashboard.html
│   ├── about.html
│   └── style.css
│
├── db
│   └── init.sql
│
├── .github
│   └── workflows
│       └── ci-cd.yml
│
├── Dockerfile
├── docker-compose.yml
└── README.md