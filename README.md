# Skill Backend

Node.js + Express backend for the Skill app, with MongoDB for storage and JWT for authentication.

## Features

- User authentication (JWT)
- File upload & storage
- Role-based access control (Trainer/Learner)
- MongoDB integration
- CORS enabled
- Environment configuration

Setup

1. Install dependencies

```powershell
cd backend; npm install
```

2. Configure environment

Edit `.env` and set `MONGODB_URI`, `JWT_SECRET`, `PORT`.

3. Run server

```powershell
npm run dev
# or
npm start
```

Testing

Register a user:

```powershell
curl -X POST http://localhost:4000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"alice\",\"password\":\"pass123\",\"role\":\"trainer\"}"
```

Login:

```powershell
curl -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"alice\",\"password\":\"pass123\"}"
```

The login response contains `{ token, user }`. The token is a JWT you can use for authenticated requests.
"# server" 
