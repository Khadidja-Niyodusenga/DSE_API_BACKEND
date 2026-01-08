# Blog Backend API Documentation

## Overview
This repository contains the Blog Backend API built with Node.js, Express, and MySQL2 using raw SQL queries.  
It provides authentication, role-based access control, and CRUD functionality for posts, categories, and tags.

---

## Features
- JWT-based authentication  
- Role-based access control (Admin, Author, Reader)  
- CRUD operations for posts  
- Admin-only management of categories and tags  
- Authors can manage only their own posts  
- Readers can view published posts only  
- Filtering posts by category, tag, or author  
- Fetch posts by ID or slug  

---

## Tech Stack
- Node.js  
- Express.js  
- MySQL  
- MySQL2  
- JWT  
- bcrypt  
- dotenv  

---

## Project Structure
controller/
routes/
middleware/
database/
server.js
.env
dse_blog_api.sql
README.md


---

## User Roles & Permissions
- Admin: Full access to users, posts, categories, and tags.  
- Author: Can create, update, and delete only their own posts.  
- Reader: Can view published posts only.  

---

## Database Design
- Tables: `users`, `posts`, `categories`, `tags`  
- All tables and relationships are defined using raw SQL in **dse_blog_api.sql**  

---

## API Routes

### Authentication & Users (Authors)
**Base route:** `/api/auth`
- `POST /api/auth/createAccount` – Create a new user account  
- `POST /api/auth/login` – Authenticate user and return JWT  
- `GET /api/auth/displayAuthor` – Display all authors  

### Categories (Admin only)
**Base route:** `/api/categories`
- `POST /api/categories/addCat` – Create a category  
- `PUT /api/categories/updateCat/:id` – Update a category  
- `GET /api/categories/displayCat` – Get all categories  
- `GET /api/categories/displayCatById/:id` – Get category by ID  
- `DELETE /api/categories/deleteCat/:id` – Delete a category  

### Posts
**Base route:** `/api/posts`
- `POST /api/posts/addPost` – Create a post  
- `PUT /api/posts/updatePost/:id` – Update a post  
- `GET /api/posts/displayPost` – Get all posts  
- `GET /api/posts/displayPostById/:id` – Get post by ID  
- `DELETE /api/posts/deletePost/:id` – Delete a post  

### Tags (Admin only)
**Base route:** `/api/tags`
- `POST /api/tags/addTag` – Create a tag  
- `PUT /api/tags/updateTag/:id` – Update a tag  
- `GET /api/tags/displayTag` – Get all tags  
- `GET /api/tags/displayTagById/:id` – Get tag by ID  
- `DELETE /api/tags/deleteTag/:id` – Delete a tag  

---

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/Khadidja-Niyodusenga/<your-repo>.git
2.Install dependencies:
   npm install
3.Configure environment variables in .env file.

4.Import database schema from dse_blog_api.sql.

5.Start the server: npm start

## Purpose of the Project
This project demonstrates backend API development skills, including authentication, authorization, relational database design, 
raw SQL usage, and clean project structure.
## Author
Names & email:Hadidja NIYODUSENGA, niyokhad@gmail.com 

GitHub: Khadidja-Niyodusenga

