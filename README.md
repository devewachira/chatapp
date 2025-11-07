# Zuriminty Chat

A modern, real-time chat application built with React, Socket.io, Node.js, Redux Toolkit, and MongoDB. Connect and communicate instantly with your team.

## Features

- 🔐 User authentication with JWT
- 💬 Real-time messaging with Socket.io
- 📷 Image and video sharing
- 👥 User search and conversation management
- 🟢 Online/offline status indicators
- 📱 Responsive design with Tailwind CSS
- 🎨 Custom Zuriminty branding

## Tech Stack

**Frontend:**
- React 18
- Redux Toolkit
- Socket.io Client
- Tailwind CSS
- React Router
- Axios

**Backend:**
- Node.js
- Express
- Socket.io
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)

## Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database (local or MongoDB Atlas)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chat-app
   ```

2. **Install dependencies**
   
   Server:
   ```bash
   cd server
   npm install
   ```
   
   Client:
   ```bash
   cd client
   npm install
   ```

3. **Configure environment variables**

   Create `server/.env`:
   ```env
   FRONTEND_URL=http://localhost:3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECREAT_KEY=your_jwt_secret_key
   PORT=8080
   ```

   Create `client/.env`:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8080
   ```

4. **Run the application**

   Start the server (from server directory):
   ```bash
   npm run dev
   ```

   Start the client (from client directory):
   ```bash
   npm start
   ```

5. **Access the application**
   
   Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
chat-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── redux/          # Redux store and slices
│   │   ├── helpers/        # Utility functions
│   │   └── assets/         # Images and static files
│   └── public/
│
└── server/                 # Node.js backend
    ├── config/             # Database configuration
    ├── controller/         # Route controllers
    ├── models/             # MongoDB models
    ├── routes/             # API routes
    ├── helpers/            # Utility functions
    ├── socket/             # Socket.io configuration
    └── public/uploads/     # Uploaded files
```

## Features Breakdown

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes

### Real-time Messaging
- Socket.io for instant message delivery
- Message history persistence
- Read receipts
- Online/offline status

### File Sharing
- Local file storage with Multer
- Support for images and videos
- Automatic file handling and serving

### User Management
- User search functionality
- Profile pictures
- User profile updates

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Zuriminty Team
