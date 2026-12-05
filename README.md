# Photo Service

A REST API for managing users, profiles, photos and categories, built with NestJS, TypeScript, TypeORM and MySQL.

The project demonstrates modular backend architecture, relational database design, JWT authentication, resource ownership, data validation and API documentation.

## Features

- User and profile management
- Photo and category management
- Relational database with TypeORM
- JWT authentication
- Password hashing with bcrypt
- User-specific authorization
- Password hash exclusion from API responses
- Automatic creation of missing photo categories
- Automatic creation of the initial user
- Request validation
- MySQL database running in Docker
- Interactive Swagger API documentation

## Tech Stack

| Technology        | Purpose                       |
| ----------------- | ----------------------------- |
| TypeScript        | Programming language          |
| NestJS            | Backend framework             |
| TypeORM           | Object-relational mapping     |
| MySQL             | Relational database           |
| Docker Compose    | Database container management |
| Passport          | Authentication                |
| JWT               | Token-based authentication    |
| bcrypt            | Password hashing              |
| class-validator   | Request validation            |
| class-transformer | Data serialization            |
| Swagger / OpenAPI | API documentation             |
| Jest              | Testing                       |

## Project Structure

```text
src/
├── auth/
├── categories/
├── photos/
├── profiles/
├── users/
├── app.controller.ts
├── app.module.ts
├── app.service.ts
├── main.ts
└── ormconfig.ts
```

The application is organized into NestJS modules, each responsible for a specific part of the system.

- **Controllers** handle HTTP requests.
- **Services** implement business logic.
- **DTOs** define and validate incoming data.
- **Entities** represent the relational database model.
- **Guards and strategies** handle authentication and access control.

## Database Model

The relational database contains four main entities:

| Entity   | Description                                 |
| -------- | ------------------------------------------- |
| User     | User credentials and account information    |
| Profile  | Additional user information                 |
| Photo    | Photo metadata, location, URL and ownership |
| Category | Photo classification                        |

### Relationships

| Relationship     | Type         |
| ---------------- | ------------ |
| User - Profile   | One-to-One   |
| User - Photo     | One-to-Many  |
| Photo - Category | Many-to-Many |

The many-to-many relationship between photos and categories is implemented through a junction table managed by TypeORM.

### Database Diagram

![Database Diagram](screenshots/Kuva-01.png)

## API Overview

| Method | Endpoint          | Description                       | Authentication |
| ------ | ----------------- | --------------------------------- | -------------- |
| GET    | `/`               | API welcome message               | No             |
| POST   | `/login`          | Authenticate a user               | No             |
| POST   | `/users`          | Create a user with a profile      | Yes            |
| GET    | `/users`          | Get all users with profiles       | No             |
| GET    | `/users/:id`      | Get a user by ID with profile     | No             |
| PATCH  | `/users/:id`      | Update own account and profile    | Yes            |
| DELETE | `/users/:id`      | Delete own account                | Yes            |
| POST   | `/categories`     | Create a category                 | Yes            |
| GET    | `/categories`     | Get all categories                | No             |
| GET    | `/categories/:id` | Get a category by ID              | No             |
| PATCH  | `/categories/:id` | Update a category                 | Yes            |
| DELETE | `/categories/:id` | Delete a category                 | Yes            |
| POST   | `/photos`         | Create a photo with categories    | Yes            |
| GET    | `/photos`         | Get all photos with categories    | No             |
| GET    | `/photos/:id`     | Get a photo by ID with categories | No             |
| PATCH  | `/photos/:id`     | Update own photo                  | Yes            |
| DELETE | `/photos/:id`     | Delete own photo                  | Yes            |

Complete endpoint definitions, request parameters, response schemas and HTTP status codes are available in the Swagger documentation.

## Authentication and Authorization

Authentication is implemented using Passport and JSON Web Tokens (JWT).

After successful authentication, the server returns an access token. The token must be included in protected requests:

```http
Authorization: Bearer <access_token>
```

Security features:

- Passwords are hashed using bcrypt.
- Password hashes are excluded from API responses using class-transformer and ClassSerializerInterceptor.
- JWT tokens expire after 20 minutes.
- POST, PATCH and DELETE operations require authentication, except the login endpoint.
- Users can modify and delete only their own accounts and photos.
- Photo ownership is determined from the authenticated user.
- Database credentials and JWT secrets are configured through environment variables.

## Installation

### Prerequisites

- Node.js
- npm
- Docker
- Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/roitonen/photo-service.git
cd photo-service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Update the `.env` file with your own database credentials, JWT secret and initial user credentials.

The `.env.example` file contains all required environment variables.

| Variable               | Description                   |
| ---------------------- | ----------------------------- |
| `COMPOSE_PROJECT_NAME` | Docker Compose project name   |
| `DB_HOST_IP`           | Database port binding address |
| `DB_HOST`              | Database hostname             |
| `DB_HOST_PORT`         | Database host port            |
| `DB_ROOT_PASSWORD`     | MySQL root password           |
| `DB_USER`              | Database username             |
| `DB_PASSWORD`          | Database user password        |
| `DB_DATABASE`          | Database name                 |
| `JWT_SECRET`           | JWT signing secret            |
| `ADMIN_USERNAME`       | Initial user username         |
| `ADMIN_PASSWORD`       | Initial user password         |

The `.env` file is excluded from version control and should never be committed to the repository.

### 4. Start the Database

```bash
docker compose up -d
```

### 5. Start the Application

Development mode:

```bash
npm run start:dev
```

The REST API is available at:

http://localhost:3000

### Stop the Database

```bash
docker compose down
```

## API Documentation

Interactive API documentation is available through Swagger UI:

http://localhost:3000/api

Swagger provides endpoint descriptions, request and response schemas, authentication support and interactive API testing.

### Swagger UI

![Swagger UI](screenshots/Kuva-02.png)

### API Schemas

Data Transfer Objects (DTOs) define the structure of incoming requests and provide validation rules.

![API Schemas](screenshots/Schemas.png)

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.