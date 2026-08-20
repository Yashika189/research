# Admin Microservice
### *(NestJS • Fastify • MongoDB • Mongoose • gRPC • Microservices Architecture)*

The **Clearlink Admin Microservice** is the central management hub for the Clearlink ecosystem. Built with NestJS and Fastify, it provides a performant and secure interface for administrators to manage sub-admins, roles and static content.

---

## Overview

This service provides the following core capabilities:

- **Sub-Admin Management** - Full lifecycle management (CRUD, activation/deactivation) for administrative users.
- **Role & Permission Management** - Granular RBAC (Role-Based Access Control) to secure system operations and module access.
- **Static Page Management** - Dynamic management of platform-wide static content, including FAQs, Terms & Conditions, and About Us pages.
- **Microservices Integration** - Seamless communication with internal services (User, Auth, Notification,Analytics) via gRPC.
- **Automated Bootstrapping** - Automatic seeding of the default permission catalog and the initial Super Admin account on system startup.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | NestJS 10.x |
| **HTTP Server** | Fastify |
| **Language** | TypeScript 5.x |
| **Database** | MongoDB |
| **ORM** | Mongoose (with NestJS Mongoose) |
| **Microservices** | gRPC |
| **Caching** | Redis |
| **Authentication** | Passport (JWT - RS256) |
| **Validation** | class-validator, class-transformer |
| **Documentation** | Swagger / OpenAPI |
| **Code Quality** | ESLint, Prettier |
| **Logging** | Pino (pino-pretty) |

---

## Project Structure

```
src/
├── common/                    # Shared utilities, constants, and decorators
├── config/                    # Configuration management
│   └── configuration.ts       # Environment configuration loading
├── database/                  # Database layer
│   ├── models/                # Mongoose schemas/models (e.g., Admin, Role, StaticPage)
│   ├── mongodb/               # MongoDB connection setup
│   └── repositories/          # Data access layer
├── i18n/                      # Internationalization files (en, ar)
├── middlewares/               # Global middleware
│   ├── filters/               # Exception filters
│   └── interceptors/          # Response & error interceptors
├── modules/                   # Feature modules
│   ├── admin/                 # Core admin identity logic
│   ├── role/                  # RBAC (Role & Permission management)
│   ├── subAdmin/              # Sub-admin management
│   ├── static-page-management/ # Static content management
│   └── grpc/                  # gRPC clients and configurations
├── providers/                 # External service provider(Encryption, etc.)
├── proto/                     # gRPC protocol buffers (.proto files)
├── swagger/                   # Swagger/OpenAPI configuration
├── utils/                     # Utility functions
├── app.module.ts              # Root application module
└── main.ts                    # Application entry point
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build the application for production |
| `npm run start` | Start the application |
| `npm run dev` | Start with NODE_ENV=dev and watch mode |
| `npm run local` | Start with NODE_ENV=local and watch mode |
| `npm run start:prod` | Start production server from compiled code |
| `npm run lint` | Run ESLint to find and fix issues |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |

---

## Getting Started

### Prerequisites

- Node.js (v20)
- MongoDB server
- Redis server

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clearlink-backend-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**

   Create a `.env` file in the root directory for local development.

   **Required Environment Variables (Example):**
   ```env
   NODE_ENV=local
   ADMIN_PORT=3005
   ADMIN_API_URL=http://localhost:3005
   APP_URL=http://localhost:3005
   
   # MongoDB
   MONGODB_URI=mongodb://localhost:27017/clearlink_admin
   
   # Redis
   REDIS_HOST=localhost
   REDIS_PORT=6379
   
   # Admin Credentials (Initial Bootstrap)
   # These are used on first run to seed the super admin
   ADMIN_NAME=Super Admin
   ADMIN_EMAIL=admin@clearlink.com
   ADMIN_PASSWORD=secure_password
   
   # gRPC
   GRPC_ADMIN=localhost:5000
   ```

4. **Run the application**
   ```bash
   # Local development mode
   npm run local
   ```

5. **Access the application**
   - API Base: `http://localhost:3001/admin/api/v1`
   - Swagger UI: `http://localhost:3001/admin/api-docs`

---

## Configuration

### Environment Variables
The application uses `@nestjs/config`. Configuration is loaded via `src/config/configuration.ts`. It support both local `.env` files and dynamic secret fetching from AWS Secrets Manager for production environments.

### API Prefix
All API endpoints are globally prefixed with `/admin/api/v1` as defined in `main.ts`.

---

## Authentication

The service utilizes **JWT Authentication** (RS256) for secure administrative access.
- **Automatic Seeding**: On the initial run, the application automatically seeds the permission catalog and creates a default super admin user if one does not already exist.
- **Granular RBAC**: A custom `PermissionGuard` ensures that administrative actions are strictly controlled based on assigned roles.

---

## API Documentation

Interactive API documentation is powered by Swagger:
- **Swagger UI**: `http://localhost:<PORT>/admin/api-docs`

The documentation provides a comprehensive interface for exploring and testing:
- **Admin Management**: Profile and identity operations.
- **Sub-Admin Operations**: Full lifecycle management.
- **Content Management**: Static page CRUD operations.
- **Role**: Role based access control.

---

## Docker

Dockerfiles are provided to handle different deployment environments:
- `Dockerfile` - Standard production-ready containerization.

Build example:
```bash
docker build -t clearlink-admin:latest .
```
