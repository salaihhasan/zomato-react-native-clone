
# Zomato Clone - Full Stack Mobile Application

A full-stack food delivery mobile application inspired by
Zomato, developed using React Native and Expo with a
Node.js backend and MongoDB database.

This project was built as part of my mobile application
development learning journey during my internship at
PW LeapX.

## Features

### Customer
- User registration and login
- Browse restaurants dynamically
- Search restaurants and filter by cuisine
- View restaurant menus
- Add food items to cart
- Cart management and simulated order placement
- Persistent login session
- Logout

### Admin
- Secure admin authentication
- Role-based admin dashboard
- Add new restaurants
- Add food items to restaurant menus
- Delete restaurants
- Dynamic data management

## Tech Stack

| Layer | Technology |
|-------|------------|
| Mobile Frontend | React Native, Expo |
| Navigation | React Navigation |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Token Storage | Expo SecureStore |
| API Integration | Fetch API |

## Architecture

React Native Mobile App
        |
    REST APIs
        |
Node.js + Express.js
        |
   MongoDB Atlas

## Project Structure

    zomato-clone/
    ├── assets/
    ├── components/
    ├── screens/
    │   ├── AuthScreen.js
    │   ├── AdminScreen.js
    │   ├── HomeScreen.js
    │   ├── MenuScreen.js
    │   └── CartScreen.js
    ├── services/
    │   └── api.js
    ├── backend/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   ├── server.js
    │   └── .env.example
    ├── App.js
    └── package.json

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go
- MongoDB Atlas account
- Xcode (for iOS simulator)

### Clone the Repository

    git clone YOUR_REPOSITORY_URL
    cd zomato-react-native-clone

### Backend Setup

    cd backend
    npm install
    cp .env.example .env

Configure the environment variables in the .env file.

    npm run dev

The backend runs on port 5001.

### Frontend Setup

From the project root:

    npm install
    npx expo start

Update the backend URL in services/api.js with your
computer's local IP address for physical device testing.

Make sure the mobile device and backend server are
connected to the same network.

### Admin Account Setup

Register a normal user and manually update its role
to "admin" in the MongoDB users collection.

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Authenticated |
| GET | /api/restaurants | Public |
| POST | /api/restaurants | Admin |
| DELETE | /api/restaurants/:id | Admin |
| GET | /api/restaurants/:id/menu | Public |
| POST | /api/restaurants/:id/menu | Admin |

## Key Learnings

- Cross-platform mobile application development
- React Native components and navigation
- REST API integration in mobile applications
- JWT authentication and authorization
- Role-based access control
- MongoDB database integration
- Secure token storage
- Dynamic data rendering
- Mobile networking and local API connectivity

## Future Improvements

- Restaurant and menu editing
- Image upload functionality
- Persistent order history
- Payment gateway integration
- Location and map integration
- Push notifications

## Disclaimer

This is an educational project inspired by Zomato.
It is not affiliated with or endorsed by Zomato.

## Author

Md Salaih Hasan

Full Stack Developer Intern at PW LeapX
