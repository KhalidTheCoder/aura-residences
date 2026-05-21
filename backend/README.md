# Aura Residences Backend

Professional NestJS + Prisma + PostgreSQL Backend for Real Estate Management

## 📋 Project Overview

Aura Residences Backend is a scalable, enterprise-grade Node.js application built with:

- **Framework**: NestJS 11 (TypeScript)
- **ORM**: Prisma with PostgreSQL adapter
- **Database**: PostgreSQL with connection pooling
- **Validation**: class-validator and class-transformer
- **Linting**: ESLint with TypeScript support
- **Code Formatting**: Prettier

## ✨ Professional Features

### Database

- ✅ Type-safe Prisma queries with full TypeScript support
- ✅ PostgreSQL with native UUID support
- ✅ Optimized indexes on foreign keys and frequently queried fields
- ✅ Enum types for status fields (type safety)
- ✅ Automatic timestamp fields (createdAt, updatedAt)
- ✅ Cascade delete relationships
- ✅ Connection pooling (min: 2, max: 20 connections)

### NestJS Configuration

- ✅ Global validation pipe with whitelist and transformation
- ✅ Global exception filter with standardized error responses
- ✅ CORS configuration
- ✅ Proper lifecycle management (OnModuleInit, OnModuleDestroy)
- ✅ Structured logging with NestJS Logger
- ✅ Environment validation with class-validator

### TypeScript & Code Quality

- ✅ Strict mode enabled (`strict: true`)
- ✅ All strict checks enabled (`noImplicitAny`, `strictBindCallApply`, etc.)
- ✅ Unused variables and parameters detection
- ✅ Source maps for debugging
- ✅ Incremental compilation

### Security & Best Practices

- ✅ Environment variable validation
- ✅ .env.example for documentation
- ✅ Proper error handling without sensitive data leaks
- ✅ SQL injection prevention via Prisma ORM
- ✅ Input sanitization through validation pipes

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL 14+

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Update .env with your database credentials
# DATABASE_URL=postgresql://username:password@localhost:5432/aura_residences

# Generate Prisma Client
npm run db:generate

# Run database migrations
npm run db:migrate

# (Optional) Seed database with sample data
npm run db:seed
```

### Development

```bash
# Start in development mode with hot reload
npm run start:dev

# Start in debug mode
npm run start:debug

# Run linting
npm run lint

# Format code
npm run format
```

### Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:cov

# Run e2e tests
npm run test:e2e
```

### Production

```bash
# Build for production
npm run build

# Run production build
npm run start:prod

# Deploy migrations in production
npm run db:migrate:prod
```

## 📊 Database Schema

### Models

#### Building

- `id` (UUID) - Primary key
- `name` (String) - Building identifier
- `createdAt` (DateTime) - Auto-generated
- `updatedAt` (DateTime) - Auto-updated
- Relations: `floors[]`

#### Floor

- `id` (UUID) - Primary key
- `level` (Int) - Floor number (0, 1, 2...)
- `label` (String) - Floor name ("Ground Floor", etc.)
- `baseZ` (Float) - Z-coordinate for 3D
- `buildingId` (UUID) - Foreign key
- `createdAt`, `updatedAt`
- Relations: `building`, `flats[]`
- Unique: `[buildingId, level]`

#### Flat

- `id` (UUID) - Primary key
- `name` (String) - Apartment identifier
- `rooms` (Float) - Number of rooms
- `area` (Float) - Living area in m²
- `price` (Int) - Monthly rent in cents
- `status` (Enum) - AVAILABLE | RESERVED | RENTED
- `geometry` (JSON) - 3D SVG builder data
- `floorId` (UUID) - Foreign key
- `createdAt`, `updatedAt`
- Relations: `floor`, `leads[]`
- Indexes: floorId, status

#### Lead

- `id` (UUID) - Primary key
- `name` (String) - Contact name
- `email` (String) - Contact email
- `phone` (String, optional) - Contact phone
- `message` (Text, optional) - Inquiry message
- `status` (Enum) - NEW | CONTACTED | CLOSED
- `flatId` (UUID, optional) - Foreign key
- `createdAt`, `updatedAt`
- Relations: `flat`
- Indexes: flatId, email, status, createdAt

## 🔧 Database Commands

```bash
# View and edit database (Prisma Studio)
npm run db:studio

# Generate Prisma Client after schema changes
npm run db:generate

# Create new migration
npm run db:migrate

# Deploy migrations (production)
npm run db:migrate:prod

# Apply schema changes without migration
npm run db:push

# Seed database with sample data
npm run db:seed
```

## 📝 Environment Variables

See `.env.example` for all available options:

```env
# Database
DATABASE_URL=postgresql://...

# Application
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=debug
```

## 🏗️ Project Structure

```
src/
├── app.module.ts           # Main application module
├── app.controller.ts       # Root controller
├── app.service.ts          # Root service
├── main.ts                 # Application entry point
├── prisma/
│   ├── prisma.module.ts    # Prisma module (global)
│   ├── prisma.service.ts   # Database service
│   └── seed.ts             # Database seeder
├── common/
│   └── filters/
│       └── global-exception.filter.ts  # Global error handler
└── config/
    └── environment.ts      # Environment validation
```

## 🔍 Code Quality Standards

### TypeScript Strict Mode

All strict flags are enabled:

- `noImplicitAny` - No implicit any types
- `strict` - All strict checks
- `noUnusedLocals` - Report unused local variables
- `noUnusedParameters` - Report unused parameters

### Linting Rules

- ESLint with TypeScript support
- Prettier code formatting
- No floating promises (async/await properly handled)
- Consistent naming conventions

### Naming Conventions

- **Files**: kebab-case (e.g., `app.service.ts`)
- **Classes**: PascalCase (e.g., `AppService`)
- **Functions/Variables**: camelCase (e.g., `getUserById`)
- **Constants**: UPPER_SNAKE_CASE
- **Database Tables**: snake_case (e.g., `buildings`, `flats`)

## 🛡️ Error Handling

Global exception filter standardizes all error responses:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [...],
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 📚 Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

UNLICENSED - Proprietary

---

**Last Updated**: 2024
**Version**: 1.0.0
**Node Version**: 18+
**NPM Version**: 9+

$ npm run test

# e2e tests

$ npm run test:e2e

# test coverage

$ npm run test:cov

````

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
````

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
