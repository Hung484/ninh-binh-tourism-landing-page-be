# Ninh Binh Tourism Landing Page - Backend API

This is the backend API for the Ninh Binh Tourism Landing Page project. It provides endpoints for content management, tour information, booking management, and newsletter subscriptions.

## Technology Stack

- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database

## Setup & Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ninh-binh-tourism-landing-page-be
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables (adjust as needed):
```
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=ninh_binh_tourism
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=24h

CORS_ORIGIN=http://localhost:5173

EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=user@example.com
EMAIL_PASSWORD=password
EMAIL_FROM=info@ninhbingtourism.com
```

4. Create the database
```bash
createdb ninh_binh_tourism
```

5. Start the server
```bash
npm run dev
```

## Database Setup

The application will automatically create tables on startup using Sequelize's `sync()` method.

For a production environment, it's recommended to use proper migrations instead.

## API Endpoints

### Public Endpoints

- **GET /api/v1/posts** - Get all posts (paginated)
- **GET /api/v1/posts/:slug** - Get a single post by slug
- **GET /api/v1/categories** - Get all categories
- **GET /api/v1/tours** - Get all tours
- **GET /api/v1/tours/:id** - Get a single tour
- **POST /api/v1/bookings** - Create a new booking
- **POST /api/v1/subscriptions** - Subscribe to the newsletter

### Admin Endpoints (Protected)

- **POST /api/v1/admin/login** - Admin login
- **GET /api/v1/admin/profile** - Get admin profile
- **GET, POST, PUT, DELETE /api/v1/admin/categories** - Manage categories
- **GET, POST, PUT, DELETE /api/v1/admin/posts** - Manage posts
- **GET, POST, PUT, DELETE /api/v1/admin/tours** - Manage tours
- **GET, PUT /api/v1/admin/bookings** - Manage bookings
- **GET, DELETE /api/v1/admin/subscribers** - Manage subscribers

## Authentication

Protected routes require a valid JWT token provided in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

You can obtain a token by making a POST request to `/api/v1/admin/login` with valid credentials.

## Error Handling

The API returns consistent error responses in the following format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": "Detailed error explanation"
  }
}
```

Common error codes:
- `VAL-001`: Validation Failed
- `AUTH-001`: Unauthorized
- `RES-001`: Resource Not Found
- `SERVER-001`: Internal Server Error

## Development

- Start development server: `npm run dev`
- Run tests: `npm test`
- Run linting: `npm run lint`

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Ensure all sensitive information is properly secured
3. Consider using PM2 or similar for process management
4. Set up proper SSL termination via reverse proxy (e.g., Nginx)

## License

[MIT](LICENSE)