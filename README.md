# Product CRUD API using Node.js, Express, and MongoDB

## Overview
This project demonstrates basic CRUD (Create, Read, Update, Delete) operations using Node.js, Express.js, and MongoDB with Mongoose.

The application exposes RESTful API endpoints to manage product data and stores the information in a MongoDB database.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman (for API testing)

## Project Structure


product-crud-mongoose
│
├── models
│ └── Product.js
│
├── server.js
├── package.json
└── README.md


## Features
- Create a new product
- Retrieve all products
- Update product details
- Delete a product
- Schema validation using Mongoose

## Installation

Clone the repository


git clone https://github.com/YOUR_USERNAME/product-crud-mongoose.git


Navigate to the project folder


cd product-crud-mongoose


Install dependencies


npm install


Start the server


node server.js


Server runs at:


http://localhost:3000


## API Endpoints

### Create Product
POST /products


{
"name": "Wireless Mouse",
"price": 29.99,
"category": "Electronics",
"inStock": true
}


### Get All Products
GET /products

### Update Product
PUT /products/:id

### Delete Product
DELETE /products/:id

## Author
Shaman Sharma  
B.Tech CSE (AML)  
Chandigarh University