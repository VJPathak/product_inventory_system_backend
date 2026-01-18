# Product Inventory System - Backend API

A RESTful API backend for the Product Inventory Management System built with Node.js, Express.js, and MongoDB.

## 📋 Project Overview

This is the **backend API** for the Product Inventory System. The backend and frontend are **separate projects** and must be installed independently.

**⚠️ Important:** Install and run this backend first before setting up the frontend application.

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Swagger** - API documentation
- **CORS** - Cross-origin resource sharing
- **Express Validator** - Request validation

## 🎯 Features

- ✅ RESTful API architecture
- ✅ CRUD operations for products
- ✅ Category management
- ✅ Pagination support
- ✅ Search functionality
- ✅ Multi-category filtering
- ✅ Server-side validation
- ✅ Error handling and logging
- ✅ Swagger API documentation
- ✅ Database indexing for performance
- ✅ Duplicate name prevention

## 📦 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Package manager
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <backend-repository-url>
cd product-inventory-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/product-inventory

# CORS Configuration (Frontend URL)
FRONTEND_URL=http://localhost:5173
```

### 4. Database Setup

Make sure MongoDB is running on your system:

```bash
# For Windows
mongod

# For macOS (with Homebrew)
brew services start mongodb-community

# For Linux
sudo systemctl start mongod
```

### 5. Seed Categories

Run the seeder to populate initial categories:

```bash
npm run seed
```

This will add predefined categories to the database.

### 6. Start the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start at: **`http://localhost:5000`**

### 7. Verify Installation

Open your browser and navigate to:
- **Health Check:** `http://localhost:5000/health`
- **API Documentation:** `http://localhost:5000/api-docs`

## 📚 API Endpoints

Base URL: `http://localhost:5000/api`

### Products Endpoints

#### 1. Get All Products (with Pagination & Filters)

```http
GET /api/products
```

**Query Parameters:**

| Parameter    | Type   | Description                           | Required |
|-------------|--------|---------------------------------------|----------|
| page        | number | Page number (default: 1)              | No       |
| limit       | number | Items per page (default: 10)          | No       |
| search      | string | Search products by name               | No       |
| categories  | string | Comma-separated category IDs          | No       |

**Example Request:**

```http
GET /api/products?page=1&limit=10&search=laptop&categories=507f1f77bcf86cd799439011,507f191e810c19729de860ea
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Laptop",
        "description": "High-performance laptop",
        "quantity": 50,
        "categories": [
          {
            "_id": "507f191e810c19729de860ea",
            "name": "Electronics"
          }
        ],
        "createdAt": "2026-01-18T10:30:00.000Z",
        "updatedAt": "2026-01-18T10:30:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "itemsPerPage": 10,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

#### 2. Get Single Product

```http
GET /api/products/:id
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "description": "High-performance laptop",
    "quantity": 50,
    "categories": [
      {
        "_id": "507f191e810c19729de860ea",
        "name": "Electronics"
      }
    ],
    "createdAt": "2026-01-18T10:30:00.000Z",
    "updatedAt": "2026-01-18T10:30:00.000Z"
  }
}
```

**Error Response (404):**

```json
{
  "success": false,
  "message": "Product not found"
}
```

#### 3. Create Product

```http
POST /api/products
```

**Request Body:**

```json
{
  "name": "Laptop",
  "description": "High-performance laptop for gaming",
  "quantity": 50,
  "categories": ["507f191e810c19729de860ea", "507f1f77bcf86cd799439011"]
}
```

**Validation Rules:**
- `name`: Required, unique, max 100 characters
- `description`: Optional, max 500 characters
- `quantity`: Required, must be >= 0
- `categories`: Required, array of valid category IDs

**Success Response (201):**

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "description": "High-performance laptop for gaming",
    "quantity": 50,
    "categories": [
      {
        "_id": "507f191e810c19729de860ea",
        "name": "Electronics"
      }
    ],
    "createdAt": "2026-01-18T10:30:00.000Z",
    "updatedAt": "2026-01-18T10:30:00.000Z"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Product with this name already exists"
}
```

#### 4. Update Product

```http
PUT /api/products/:id
```

**Request Body:**

```json
{
  "name": "Updated Laptop",
  "description": "Updated description",
  "quantity": 75,
  "categories": ["507f191e810c19729de860ea"]
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Updated Laptop",
    "description": "Updated description",
    "quantity": 75,
    "categories": [
      {
        "_id": "507f191e810c19729de860ea",
        "name": "Electronics"
      }
    ],
    "createdAt": "2026-01-18T10:30:00.000Z",
    "updatedAt": "2026-01-18T12:45:00.000Z"
  }
}
```

#### 5. Delete Product

```http
DELETE /api/products/:id
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Error Response (404):**

```json
{
  "success": false,
  "message": "Product not found"
}
```

### Categories Endpoints

#### 1. Get All Categories

```http
GET /api/categories
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "_id": "507f191e810c19729de860ea",
      "name": "Electronics",
      "createdAt": "2026-01-18T10:00:00.000Z",
      "updatedAt": "2026-01-18T10:00:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Furniture",
      "createdAt": "2026-01-18T10:00:00.000Z",
      "updatedAt": "2026-01-18T10:00:00.000Z"
    }
  ]
}
```

## 📂 Project Structure

```
backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── swagger.js           # Swagger configuration
├── controllers/
│   ├── productController.js # Product CRUD logic
│   └── categoryController.js# Category logic
├── models/
│   ├── Product.js           # Product schema
│   └── Category.js          # Category schema
├── routes/
│   ├── index.js             # Main router
│   ├── productRoutes.js     # Product routes
│   └── categoryRoutes.js    # Category routes
├── middlewares/
│   ├── validation.js        # Request validation
│   ├── errorHandler.js      # Error handling
│   └── errorLogger.js       # Error logging
├── utils/
│   └── ApiResponse.js       # Standardized API responses
├── seeders/
│   └── categorySeeder.js    # Category seeder
├── app.js                   # Express app setup
├── server.js                # Server entry point
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies
└── README.md               # Documentation
```

## 🔧 Available Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run category seeder
npm run seed

# Run tests (if configured)
npm test
```

## 🛡️ Validation & Error Handling

### Server-Side Validation

All incoming requests are validated using Express Validator:

- **Product Name:** Required, unique, max 100 characters
- **Description:** Optional, max 500 characters
- **Quantity:** Required, must be >= 0
- **Categories:** Required, must be an array of valid MongoDB ObjectIds

### Error Responses

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

### Common Error Codes

- `400` - Bad Request (validation errors, duplicate names)
- `404` - Not Found (product/category doesn't exist)
- `500` - Internal Server Error

## 📊 Database Schema

### Product Schema

```javascript
{
  name: String (required, unique, max: 100),
  description: String (max: 500),
  quantity: Number (required, min: 0, default: 0),
  categories: [ObjectId] (ref: 'Category'),
  timestamps: true
}
```

**Indexes:**
- Text index on `name` for search optimization
- Index on `categories` for filter optimization

### Category Schema

```javascript
{
  name: String (required, unique, max: 50),
  timestamps: true
}
```

## 🚀 Performance Optimizations

- Database indexing for fast searches and filters
- Query pagination to limit data transfer
- Efficient MongoDB queries with population
- Error logging middleware
- CORS optimization

## 📝 API Documentation

Interactive API documentation is available via Swagger UI:

**URL:** `http://localhost:5000/api-docs`

Features:
- Try out API endpoints directly
- View request/response schemas
- See all available parameters
- Interactive testing interface

## 🔗 Frontend Integration

This backend is designed to work with the frontend Vite + React application.

**Important Setup Order:**

1. ✅ **First:** Install and run this backend (Port 5000)
2. ✅ **Second:** Install and run the frontend (Port 5173)

The frontend is pre-configured to connect to: `http://localhost:5000/api`

## 🧪 Testing the API

### Using cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Create a product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","description":"Test","quantity":10,"categories":["CATEGORY_ID"]}'

# Delete a product
curl -X DELETE http://localhost:5000/api/products/PRODUCT_ID
```

### Using Postman

1. Import the Swagger JSON from `http://localhost:5000/api-docs.json`
2. Test all endpoints with the interactive interface

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
sudo systemctl status mongod  # Linux
brew services list             # macOS

# Restart MongoDB
sudo systemctl restart mongod  # Linux
brew services restart mongodb-community  # macOS
```

### Port Already in Use

```bash
# Change PORT in .env file or kill the process
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### Categories Not Found

```bash
# Run the seeder
npm run seed
```

## 📧 Contact

**Developer:** Vashishth  
**Assessment Date:** 18th January 2026  
**Company:** Techerudite

## 📄 License

This project is created for educational and assessment purposes.

---

## ⚠️ Next Steps

After successfully setting up this backend:

1. ✅ Verify the server is running at `http://localhost:5000`
2. ✅ Check health endpoint: `http://localhost:5000/health`
3. ✅ View API docs: `http://localhost:5000/api-docs`
4. ✅ Run the category seeder: `npm run seed`
5. ✅ **Now proceed to install the frontend application**

**Frontend Repository:** [Link to frontend repository]

The frontend will automatically connect to this backend API at `http://localhost:5000/api`

---

**Note:** This is the backend API only. The frontend is a separate project and must be installed separately.