# REST API with Node.js, Express, and Mongoose

## Setup Instructions

1. **Install dependencies** (already done):
   ```
   npm install
   ```

2. **Configure MongoDB**:
   - Edit `config/.env` file
   - For local MongoDB: `MONGO_URI=mongodb://localhost:27017/usersdb`
   - For MongoDB Atlas: `MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name`

3. **Start the server**:
   ```
   node server.js
   ```

## API Endpoints

### 1. GET /users - Get all users
**Request:**
```
GET http://localhost:5000/users
```

### 2. POST /users - Create a new user
**Request:**
```
POST http://localhost:5000/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```

### 3. PUT /users/:id - Update a user by ID
**Request:**
```
PUT http://localhost:5000/users/USER_ID_HERE
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 30
}
```

### 4. DELETE /users/:id - Delete a user by ID
**Request:**
```
DELETE http://localhost:5000/users/USER_ID_HERE
```

## Testing with Postman

1. Open Postman
2. Create a new request for each endpoint above
3. Set the appropriate HTTP method (GET, POST, PUT, DELETE)
4. For POST and PUT requests, add JSON data in the Body tab (select raw > JSON)
5. Send the request and check the response

## Project Structure
```
├── config/
│   └── .env
├── models/
│   └── User.js
├── server.js
├── package.json
└── README.md
```
