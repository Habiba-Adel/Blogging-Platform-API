# 📝 Blogging Platform REST API

A fully functional **RESTful API** for a personal blogging platform built with **Node.js**, **Express**, **MongoDB**, and **Joi validation**. This project demonstrates professional backend development skills including CRUD operations, advanced search functionality, robust data validation, and comprehensive error handling.

---

## ✨ Features

- ✅ **Complete CRUD Operations**
  - Create new blog posts with rich metadata
  - Retrieve all posts or individual posts by ID
  - Update existing posts with validation
  - Delete posts with proper status codes
  
- 🔍 **Advanced Search Functionality**
  - Wildcard search across `title`, `content`, and `category`
  - Case-insensitive matching for better user experience
  - Query parameter-based filtering
  
- 🛡️ **Robust Data Validation**
  - Joi schema validation for all incoming data
  - Type checking for all fields
  - Required field validation
  - Array validation for tags
  
- ⚠️ **Professional Error Handling**
  - Validation errors (400 Bad Request)
  - Not found errors (404 Not Found)
  - Server errors (500 Internal Server Error)
  - Success responses (200 OK, 201 Created, 204 No Content)
  
- 📊 **Structured JSON Responses**
  - Consistent response format across all endpoints
  - Timestamps for created and updated dates
  - Clear error messages

---

## 🎥 Demo

🎬 **[Watch the Full Demo Video](https://drive.google.com/file/d/12xlSXct7Be-yigiBK-fTafAYUc-M-s8d/view?usp=drive_link)**

See the API in action! This demo covers all CRUD operations, validation, error handling, and search functionality using Postman.

---

## 🚀 Technologies Used

| Technology | Purpose |
|-----------|---------|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) | JavaScript runtime environment |
| ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) | Fast, minimalist web framework |
| ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) | NoSQL cloud database (Atlas) |
| ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white) | ODM for MongoDB |
| ![Joi](https://img.shields.io/badge/Joi-blue?style=for-the-badge) | Schema validation library |
| ![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white) | API testing and documentation |

---

## 🔗 API Endpoints

| Method | Endpoint | Description | Status Codes |
|--------|---------|-------------|--------------|
| 🟢 GET    | `/post/` | Get all blog posts (with optional search) | 200 OK |
| 🟢 GET    | `/post/:id` | Get a specific post by ID | 200 OK, 404 Not Found |
| 🟡 POST   | `/post/` | Create a new blog post | 201 Created, 400 Bad Request |
| 🟠 PUT    | `/post/:id` | Update an existing post | 200 OK, 400 Bad Request, 404 Not Found |
| 🔴 DELETE | `/post/:id` | Delete a post by ID | 204 No Content, 404 Not Found |

### 🔎 Search Functionality

Add the `term` query parameter to search across posts:

```bash
GET /post/?term=backend
```

This searches for "backend" in the `title`, `content`, and `category` fields of all posts (case-insensitive).

### 📋 Detailed Endpoint Information

#### 1️⃣ **Create a New Post**
```http
POST /post/
Content-Type: application/json
```
Creates a new blog post with validation using Joi.

**Request Body:**
```json
{
  "title": "Understanding MongoDB Indexes",
  "content": "Indexes in MongoDB improve query performance and are essential for scalable applications.",
  "category": "Database",
  "tags": ["mongodb", "database", "performance"]
}
```

**Response (201 Created):**
```json
{
  "id": "695cc1a52677f91380ec56ea",
  "title": "Understanding MongoDB Indexes",
  "content": "Indexes in MongoDB improve query performance...",
  "category": "Database",
  "tags": ["mongodb", "database", "performance"],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

**Validation Rules:**
- `title`: Required, minimum 3 characters
- `content`: Required, minimum 10 characters
- `category`: Required, minimum 2 characters
- `tags`: Optional array of strings

---

#### 2️⃣ **Get All Posts**
```http
GET /post/
```
Retrieves all posts from the database, sorted by newest first.

**Response (200 OK):**
```json
[
  {
    "id": "695cc1a52677f91380ec56ea",
    "title": "Understanding MongoDB Indexes",
    "content": "Indexes in MongoDB improve query performance...",
    "category": "Database",
    "tags": ["mongodb", "database"],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

---

#### 3️⃣ **Get Specific Post by ID**
```http
GET /post/:id
```
Retrieves a single post using its MongoDB ObjectId.

**Example:**
```http
GET /post/695cc1a52677f91380ec56ea
```

**Response (200 OK):**
```json
{
  "id": "695cc1a52677f91380ec56ea",
  "title": "Understanding MongoDB Indexes",
  "content": "Indexes in MongoDB improve query performance...",
  "category": "Database",
  "tags": ["mongodb", "database"],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Post not found"
}
```

---

#### 4️⃣ **Update Existing Post**
```http
PUT /post/:id
Content-Type: application/json
```
Updates an existing post by ID with validation.

**Example:**
```http
PUT /post/695cc0bc2677f91380ec56e8
```

**Request Body:**
```json
{
  "title": "Advanced Node.js Concepts",
  "content": "Deep dive into Node.js event loop and asynchronous patterns.",
  "category": "Backend",
  "tags": ["nodejs", "api", "express"]
}
```

**Response (200 OK):**
```json
{
  "id": "695cc0bc2677f91380ec56e8",
  "title": "Advanced Node.js Concepts",
  "content": "Deep dive into Node.js event loop...",
  "category": "Backend",
  "tags": ["nodejs", "api", "express"],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T11:45:00Z"
}
```

---

#### 5️⃣ **Delete Post**
```http
DELETE /post/:id
```
Deletes a post by its ID.

**Example:**
```http
DELETE /post/695cc1a52677f91380ec56ea
```

**Response (204 No Content):**
```json
{
  "message": "Post deleted successfully"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Post not found"
}
```

---

#### 6️⃣ **Search Posts by Term**
```http
GET /post/?term=keyword
```
Performs a case-insensitive wildcard search across `title`, `content`, and `category` fields.

**Example:**
```http
GET /post/?term=backend
```

**Response (200 OK):**
```json
[
  {
    "id": "695cc0bc2677f91380ec56e8",
    "title": "Node.js REST API with Express",
    "content": "This post explains backend development...",
    "category": "Backend",
    "tags": ["nodejs", "express"],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

**Response (No matches):**
```json
[]
```

---

#### 7️⃣ **Validation Testing**
```http
POST /post/
Content-Type: application/json
```
Test endpoint to verify Joi validation works correctly.

**Invalid Request Body:**
```json
{
  "title": "No",
  "content": "Short",
  "category": "B"
}
```

**Response (400 Bad Request):**
```json
{
  "error": "\"title\" length must be at least 3 characters long"
}
```

---

## 📮 Postman Collection

This project includes a comprehensive Postman collection with **8 pre-configured requests** covering all API functionality:

1. ✅ Adding new Post
2. 📋 Getting all existed posts
3. 🔍 Getting specific post by using its ID
4. ✏️ Update existing post
5. 🗑️ Deleting existing post
6. ⚠️ Testing the validation with using JOI
7. 🔎 Getting posts by searching using term
8. ❌ Getting specific not existed post (404 error testing)

### Import Instructions:
1. Open Postman
2. Click "Import" button
3. Select the `Blog API collection.json` file from the project
4. All requests will be ready to use with detailed descriptions

**Note:** Make sure your server is running on `http://localhost:8080` before testing!

---

## 🏗️ Project Structure

```
blogging-platform-api/
│
├── 📂 controllers/
│   └── post.js              # Business logic for CRUD operations
│
├── 📂 middlewares/
│   └── validate.js          # Joi validation middleware
│
├── 📂 models/
│   └── post.js              # Mongoose schema and model
│
├── 📂 routes/
│   └── post.js              # API route definitions
│
├── 📂 validations/
│   └── postValidation.js    # Joi validation schemas
│
├── 📄 .env                  # Environment variables (not committed)
├── 📄 .gitignore            # Git ignore file
├── 📄 index.js              # Application entry point
├── 📄 package.json          # Project dependencies
└── 📄 README.md             # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn package manager
- Postman (for testing)

### Installation

1️⃣ **Clone the repository:**

```bash
git clone https://github.com/your-username/blogging-platform-api.git
cd blogging-platform-api
```

2️⃣ **Install dependencies:**

```bash
npm install
```

3️⃣ **Set up environment variables:**

Create a `.env` file in the root directory:

```env
MONGOURL=mongodb+srv://username:password@cluster.mongodb.net/blogging-platform
PORT=8080
```

4️⃣ **Start the server:**

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

5️⃣ **Test the API:**

The server will start on `http://localhost:8080`. Use Postman or any HTTP client to test the endpoints!

---

## 🧪 Testing

### Using Postman

1. Import the Postman collection (if provided)
2. Set the base URL to `http://localhost:8080`
3. Test all endpoints:
   - Create multiple posts
   - Retrieve all posts
   - Search posts by term
   - Update a specific post
   - Delete a post

### Manual Testing

```bash
# Create a post
curl -X POST http://localhost:8080/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Post","content":"Test content","category":"Tech","tags":["test"]}'

# Get all posts
curl http://localhost:8080/posts

# Search posts
curl http://localhost:8080/posts?term=test

# Get single post
curl http://localhost:8080/posts/{id}

# Update a post
curl -X PUT http://localhost:8080/posts/{id} \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Post","content":"Updated content","category":"Tech","tags":["updated"]}'

# Delete a post
curl -X DELETE http://localhost:8080/posts/{id}
```

---

## 📚 Key Learnings

Through this project, I gained hands-on experience with:

- 🎯 RESTful API design principles and best practices
- 🔐 Data validation and sanitization using Joi
- 🗄️ MongoDB database operations with Mongoose ODM
- 🚦 HTTP status codes and proper error handling
- 🔍 Implementing search functionality with regex
- 📝 Request/response cycle in Express.js
- 🏗️ MVC architecture pattern
- ✅ API testing with Postman

---

## 🎯 Future Enhancements

- [ ] 🔐 Add authentication and authorization (JWT)
- [ ] 📄 Implement pagination for large datasets
- [ ] 👤 Add user management and multi-author support
- [ ] 💬 Add comments functionality
- [ ] 👍 Implement likes/reactions system
- [ ] 📸 Add image upload support
- [ ] 🔔 Add notification system
- [ ] 📊 Add analytics dashboard
- [ ] 🌐 Add API rate limiting
- [ ] 📖 Generate API documentation with Swagger

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Habiba-Adel/blogging-platform-api/issues).

---

## 💖 Made with ❤️ by Habiba Abdelgowad

---
