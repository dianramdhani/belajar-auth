# Product Requirements Document (PRD)
# Multi-Role News Portal - Backend Implementation

**Version:** 1.0  
**Date:** 2026-03-01  
**Status:** Ready for Implementation  

---

## 1. Ringkasan Eksekutif

### Pernyataan Masalah
Frontend aplikasi news portal sudah selesai diimplementasi dengan mock API, namun backend real belum tersedia untuk production use. Diperlukan backend yang robust dengan database persistence, authentication yang aman, dan API yang terstruktur.

### Solusi yang Diusulkan
Membangun backend REST API menggunakan Express.js + Prisma ORM dengan SQLite database yang menyediakan:
- RESTful API endpoints untuk semua fitur
- JWT-based authentication & authorization
- Role-based access control (RBAC) enforcement
- Data persistence dengan Prisma ORM
- Logging dan monitoring untuk production readiness

### Kriteria Keberhasilan
1. **API Response Time** < 200ms untuk 95% requests
2. **Authentication** JWT token validation < 50ms
3. **Database Queries** < 100ms untuk semua endpoints
4. **API Coverage** 100% endpoint sesuai dengan frontend requirements
5. **Error Rate** < 1% untuk production requests
6. **Test Coverage** >= 70% untuk critical paths

---

## 2. Pengalaman Pengguna & Fungsionalitas

### Persona Pengguna

| Role | Deskripsi | API Needs |
|------|-----------|-----------|
| **Anonymous User** | Pengunjung tanpa akun | Read public articles, categories |
| **Reader** | User terdaftar (reader role) | All anonymous + bookmarks, reading history |
| **Journalist** | Penulis konten | All reader + CRUD own articles, view analytics |
| **Editor** | Moderator/Kurator | All journalist + approve/reject articles, manage categories |
| **System** | Backend services | Audit logging, monitoring |

### User Stories

#### Authentication & User Management

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-01 | Sebagai user, saya ingin register dengan email & password agar bisa akses fitur personal | - POST /auth/register<br>- Validasi email unique<br>- Password min 8 chars<br>- Return user + JWT token | ⬜ |
| US-02 | Sebagai user, saya ingin login agar bisa akses akun saya | - POST /auth/login<br>- Validate credentials<br>- Return JWT token (expiry 7 days)<br>- Refresh token support | ⬜ |
| US-03 | Sebagai user, saya ingin logout agar session saya terminated | - POST /auth/logout<br>- Invalidate token (optional)<br>- Clear client state | ⬜ |
| US-04 | Sebagai user, saya ingin get current user info agar bisa lihat profile | - GET /auth/me<br>- Protected route<br>- Return user data tanpa password | ⬜ |
| US-05 | Sebagai user, saya ingin update profile agar bisa ubah data saya | - PATCH /users/:id<br>- Protected route<br>- Validate input | ⬜ |

#### Articles Management

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-10 | Sebagai user, saya ingin lihat list artikel terbaru agar bisa baca berita | - GET /articles<br>- Pagination (limit, offset)<br>- Filter by category, status<br>- Sort by publishedAt DESC | ⬜ |
| US-11 | Sebagai user, saya ingin lihat detail artikel agar bisa baca konten lengkap | - GET /articles/:id<br>- Increment view count<br>- Return article + author + category | ⬜ |
| US-12 | Sebagai user, saya ingin search artikel agar bisa temukan topik spesifik | - GET /articles/search?q=<query><br>- Full-text search on title, content<br>- Highlight matched text | ⬜ |
| US-13 | Sebagai journalist, saya ingin create artikel baru agar bisa publish tulisan | - POST /articles<br>- Protected: journalist+<br>- Validate title, content, categoryId<br>- Default status: draft | ⬜ |
| US-14 | Sebagai journalist, saya ingin update artikel saya agar bisa edit konten | - PATCH /articles/:id<br>- Protected: author or editor<br>- Partial update support | ⬜ |
| US-15 | Sebagai journalist, saya ingin delete artikel saya agar bisa hapus konten | - DELETE /articles/:id<br>- Protected: author or editor<br>- Soft delete or hard delete | ⬜ |
| US-16 | Sebagai journalist, saya ingin submit artikel untuk review agar bisa publish | - PATCH /articles/:id/status<br>- Change status: draft → pending<br>- Protected: author only | ⬜ |
| US-17 | Sebagai journalist, saya ingin lihat artikel saya agar bisa manage konten | - GET /articles/my<br>- Protected: journalist+<br>- Filter by status | ⬜ |

#### Editor Review Flow

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-20 | Sebagai editor, saya ingin lihat queue artikel pending agar bisa review | - GET /articles/pending<br>- Protected: editor only<br>- Return pending articles | ⬜ |
| US-21 | Sebagai editor, saya ingin approve artikel agar bisa publish | - PATCH /articles/:id/approve<br>- Protected: editor only<br>- Status: pending → published<br>- Set publishedAt | ⬜ |
| US-22 | Sebagai editor, saya ingin reject artikel agar journalist tahu feedback | - PATCH /articles/:id/reject<br>- Protected: editor only<br>- Status: pending → rejected<br>- Store rejectionReason | ⬜ |
| US-23 | Sebagai editor, saya ingin edit semua artikel agar bisa fix konten | - PATCH /articles/:id<br>- Protected: editor only<br>- Bypass author restriction | ⬜ |

#### Categories Management

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-30 | Sebagai user, saya ingin lihat list kategori agar bisa browse by topic | - GET /categories<br>- Public endpoint<br>- Return all active categories | ⬜ |
| US-31 | Sebagai editor, saya ingin create kategori agar bisa organize konten | - POST /categories<br>- Protected: editor only<br>- Validate name unique | ⬜ |
| US-32 | Sebagai editor, saya ingin update kategori agar bisa fix nama | - PATCH /categories/:id<br>- Protected: editor only<br>- Validate name unique | ⬜ |
| US-33 | Sebagai editor, saya ingin delete kategori agar bisa cleanup | - DELETE /categories/:id<br>- Protected: editor only<br>- Cascade or restrict delete | ⬜ |

#### Bookmarks & Reading History

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-40 | Sebagai reader, saya ingin bookmark artikel agar bisa baca nanti | - POST /bookmarks<br>- Protected: reader+<br>- Store userId + articleId | ⬜ |
| US-41 | Sebagai reader, saya ingin lihat bookmarks saya agar bisa akses artikel saved | - GET /bookmarks<br>- Protected: reader+<br>- Return user's bookmarks | ⬜ |
| US-42 | Sebagai reader, saya ingin hapus bookmark agar bisa cleanup | - DELETE /bookmarks/:articleId<br>- Protected: reader+<br>- Remove user's bookmark | ⬜ |
| US-43 | Sebagai reader, saya ingin auto-record reading history agar bisa track bacaan | - POST /reading-history<br>- Auto-called on article view<br>- Store userId + articleId + timestamp | ⬜ |
| US-44 | Sebagai reader, saya ingin lihat reading history saya | - GET /reading-history<br>- Protected: reader+<br>- Return user's history (limit 50) | ⬜ |

#### Logging & Monitoring

| ID | User Story | Acceptance Criteria | Done |
|----|------------|---------------------|------|
| US-50 | Sebagai admin, saya ingin request logging agar bisa debug issues | - Log all requests<br>- Include method, path, status, duration<br>- Structured logging (JSON) | ⬜ |
| US-51 | Sebagai admin, saya ingin error tracking agar bisa monitor failures | - Log all errors<br>- Include stack trace, user context<br>- Alert on critical errors | ⬜ |
| US-52 | Sebagai admin, saya ingin audit logs agar bisa track user actions | - Log critical actions (login, create, update, delete)<br>- Store userId, action, entity, timestamp | ⬜ |
| US-53 | Sebagai admin, saya ingin health check endpoint agar bisa monitor uptime | - GET /health<br>- Return status, uptime, db connection<br>- No auth required | ⬜ |

### Non-Goals (v1.0)
- ❌ File upload (images, attachments) - akan ditambahkan di v1.1
- ❌ Comments system - akan ditambahkan di v1.1
- ❌ Real-time notifications (WebSocket) - akan ditambahkan di v1.2
- ❌ Email notifications - akan ditambahkan di v1.2
- ❌ Advanced analytics dashboard - akan ditambahkan di v2.0
- ❌ Full-text search dengan Elasticsearch - gunakan SQLite FTS untuk v1.0
- ❌ Rate limiting & throttling - akan ditambahkan di v1.1
- ❌ API versioning - gunakan /api/v1 prefix untuk future

---

## 3. Spesifikasi Teknis

### 3.1 Technology Stack

| Component | Technology | Version | Reason |
|-----------|------------|---------|--------|
| **Runtime** | Node.js | 20.x LTS | Stable, LTS support |
| **Framework** | Express.js | 4.x | Already in setup, mature |
| **Language** | TypeScript | 5.x | Type safety, frontend alignment |
| **ORM** | Prisma | 5.x | Type-safe, auto-generated types |
| **Database** | SQLite | 3.x | Lightweight, file-based, no setup |
| **Auth** | JWT (jsonwebtoken) | 9.x | Stateless, frontend compatible |
| **Password Hash** | bcrypt | 5.x | Industry standard |
| **Validation** | Zod | 3.x | Runtime validation, TypeScript |
| **Logging** | Pino | 8.x | Fast, structured logging |
| **Testing** | Vitest + Supertest | Latest | Fast, TypeScript support |

### 3.2 Database Schema (Prisma)

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

enum Role {
  READER
  JOURNALIST
  EDITOR
}

enum ArticleStatus {
  DRAFT
  PENDING
  PUBLISHED
  REJECTED
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  name      String
  role      Role     @default(READER)
  avatarUrl String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  articles      Article[]
  bookmarks     Bookmark[]
  readingHistory ReadingHistory[]
  auditLogs     AuditLog[]

  @@index([email])
  @@index([role])
}

model Category {
  id        String   @id @default(uuid())
  name      String   @unique
  slug      String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  articles Article[]

  @@index([slug])
}

model Article {
  id          String        @id @default(uuid())
  title       String
  content     String
  excerpt     String
  status      ArticleStatus @default(DRAFT)
  viewCount   Int           @default(0)
  publishedAt DateTime?
  rejectionReason String?
  categoryId  String
  authorId    String
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt

  category  Category @relation(fields: [categoryId], references: [id])
  author    User     @relation(fields: [authorId], references: [id])
  bookmarks Bookmark[]

  @@index([status])
  @@index([categoryId])
  @@index([authorId])
  @@index([publishedAt])
  @@index([status, publishedAt])
}

model Bookmark {
  id        String   @id @default(uuid())
  userId    String
  articleId String
  createdAt DateTime @default(now())

  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  article Article @relation(fields: [articleId], references: [id], onDelete: Cascade)

  @@unique([userId, articleId])
  @@index([userId])
  @@index([articleId])
}

model ReadingHistory {
  id        String   @id @default(uuid())
  userId    String
  articleId String
  viewedAt  DateTime @default(now())

  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  article Article @relation(fields: [articleId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([articleId])
  @@index([userId, viewedAt])
}

model AuditLog {
  id        String   @id @default(uuid())
  userId    String?
  action    String
  entity    String
  entityId  String?
  metadata  String?  // JSON string
  ipAddress String?
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id])

  @@index([userId])
  @@index([action])
  @@index([createdAt])
}
```

### 3.3 API Endpoints

#### Authentication

```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
GET    /api/auth/me            - Get current user
```

#### Users

```
GET    /api/users              - Get all users (editor only)
GET    /api/users/:id          - Get user by ID
PATCH  /api/users/:id          - Update user
```

#### Articles

```
GET    /api/articles           - Get all articles (published)
GET    /api/articles/:id       - Get article by ID
POST   /api/articles           - Create article (journalist+)
PATCH  /api/articles/:id       - Update article (author or editor)
DELETE /api/articles/:id       - Delete article (author or editor)
GET    /api/articles/my        - Get my articles (journalist+)
GET    /api/articles/pending   - Get pending articles (editor only)
PATCH  /api/articles/:id/approve   - Approve article (editor only)
PATCH  /api/articles/:id/reject    - Reject article (editor only)
GET    /api/articles/search    - Search articles
```

#### Categories

```
GET    /api/categories         - Get all categories
POST   /api/categories         - Create category (editor only)
PATCH  /api/categories/:id     - Update category (editor only)
DELETE /api/categories/:id     - Delete category (editor only)
```

#### Bookmarks

```
GET    /api/bookmarks          - Get my bookmarks
POST   /api/bookmarks          - Create bookmark
DELETE /api/bookmarks/:articleId - Delete bookmark
```

#### Reading History

```
GET    /api/reading-history    - Get my reading history
POST   /api/reading-history    - Create reading history record
```

#### System

```
GET    /health                 - Health check
GET    /api/audit-logs         - Get audit logs (admin only)
```

### 3.4 Authentication & Authorization

#### JWT Token Structure

```typescript
interface JWTPayload {
  sub: string;    // User ID
  email: string;
  role: Role;
  iat: number;    // Issued at
  exp: number;    // Expiration (7 days)
}
```

#### Token Flow

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Auth
    participant DB

    Client->>API: POST /auth/login (credentials)
    API->>Auth: Validate credentials
    Auth->>DB: Query user by email
    DB-->>Auth: User data
    Auth->>Auth: Verify password (bcrypt)
    Auth->>Auth: Generate JWT token
    Auth-->>API: Token + user data
    API-->>Client: { user, token }

    Client->>API: GET /articles (with token)
    API->>Auth: Verify JWT token
    Auth-->>API: Decoded payload
    API->>DB: Query articles
    DB-->>API: Articles data
    API-->>Client: Articles
```

#### Role-Based Access Control Matrix

| Endpoint | Anonymous | Reader | Journalist | Editor |
|----------|-----------|--------|------------|--------|
| GET /articles | ✅ | ✅ | ✅ | ✅ |
| GET /articles/:id | ✅ | ✅ | ✅ | ✅ |
| POST /articles | ❌ | ❌ | ✅ | ✅ |
| PATCH /articles/:id | ❌ | ❌ | Own | ✅ All |
| DELETE /articles/:id | ❌ | ❌ | Own | ✅ All |
| GET /articles/pending | ❌ | ❌ | ❌ | ✅ |
| POST /categories | ❌ | ❌ | ❌ | ✅ |
| POST /bookmarks | ❌ | ✅ | ✅ | ✅ |
| GET /reading-history | ❌ | ✅ | ✅ | ✅ |

### 3.5 Request/Response Examples

#### Register User

```typescript
// POST /api/auth/register
// Request:
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "READER"
}

// Response 201:
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "READER",
    "createdAt": "2026-03-01T00:00:00Z"
  },
  "token": "jwt_token_here"
}
```

#### Create Article

```typescript
// POST /api/articles
// Headers: Authorization: Bearer <token>
// Request:
{
  "title": "My Article Title",
  "content": "Article content here...",
  "categoryId": "category-uuid"
}

// Response 201:
{
  "id": "article-uuid",
  "title": "My Article Title",
  "content": "Article content here...",
  "excerpt": "Article content here...",
  "status": "DRAFT",
  "viewCount": 0,
  "categoryId": "category-uuid",
  "authorId": "user-uuid",
  "createdAt": "2026-03-01T00:00:00Z",
  "updatedAt": "2026-03-01T00:00:00Z"
}
```

#### Error Response

```typescript
// Error 400 (Bad Request):
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    },
    {
      "field": "content",
      "message": "Content must be at least 100 characters"
    }
  ]
}

// Error 401 (Unauthorized):
{
  "statusCode": 401,
  "message": "Unauthorized: Invalid or expired token"
}

// Error 403 (Forbidden):
{
  "statusCode": 403,
  "message": "Forbidden: Insufficient permissions"
}

// Error 404 (Not Found):
{
  "statusCode": 404,
  "message": "Article not found"
}
```

### 3.6 Logging & Monitoring

#### Request Logging Middleware

```typescript
// Log structure:
{
  "level": "info",
  "time": "2026-03-01T00:00:00.000Z",
  "reqId": "unique-request-id",
  "method": "GET",
  "path": "/api/articles",
  "statusCode": 200,
  "duration": 45,
  "userId": "user-uuid",
  "ip": "192.168.1.1"
}
```

#### Audit Log Events

```typescript
enum AuditAction {
  LOGIN = 'auth.login',
  LOGOUT = 'auth.logout',
  REGISTER = 'auth.register',
  ARTICLE_CREATE = 'article.create',
  ARTICLE_UPDATE = 'article.update',
  ARTICLE_DELETE = 'article.delete',
  ARTICLE_APPROVE = 'article.approve',
  ARTICLE_REJECT = 'article.reject',
  CATEGORY_CREATE = 'category.create',
  CATEGORY_UPDATE = 'category.update',
  CATEGORY_DELETE = 'category.delete',
}
```

### 3.7 Environment Variables

```env
# Server
NODE_ENV=development
PORT=3001
API_PREFIX=/api

# Database
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Logging
LOG_LEVEL=info
LOG_FORMAT=json

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173
```

---

## 4. Keamanan & Privasi

### 4.1 Security Measures

| Aspect | Implementation |
|--------|----------------|
| **Password Storage** | bcrypt with salt rounds = 10 |
| **JWT Secret** | Environment variable, min 32 chars |
| **Token Expiry** | 7 days, refresh on login |
| **Input Validation** | Zod schema validation on all inputs |
| **SQL Injection** | Prisma parameterized queries |
| **XSS Protection** | Sanitize user inputs, escape outputs |
| **CORS** | Configured allowed origins only |
| **Rate Limiting** | TBD (v1.1) |
| **Helmet.js** | Security headers middleware |

### 4.2 Data Privacy

- Passwords never returned in API responses
- Sensitive fields excluded from JSON serialization
- Audit logs track all data modifications
- Reading history is user-specific and private
- Bookmarks are private to each user

### 4.3 Compliance Considerations

- User data deletion on request (GDPR right to be forgotten)
- Data export capability (GDPR data portability)
- Audit logs for compliance tracking
- IP address logging for security

---

## 5. Roadmap & Peluncuran Bertahap

### Phase 1: Core API (v1.0) - 2 Weeks

**Week 1: Foundation**
- [ ] Setup Express + TypeScript + Prisma
- [ ] Database schema design & migration
- [ ] Authentication endpoints (register, login, logout)
- [ ] JWT middleware & authorization guards
- [ ] User management endpoints

**Week 2: Business Logic**
- [ ] Articles CRUD endpoints
- [ ] Categories CRUD endpoints
- [ ] Bookmarks endpoints
- [ ] Reading history endpoints
- [ ] Editor review flow (approve/reject)
- [ ] Logging middleware
- [ ] Health check endpoint

### Phase 2: Enhancement (v1.1) - 1 Week

- [ ] Search functionality with SQLite FTS
- [ ] File upload for article images
- [ ] Rate limiting middleware
- [ ] Email notifications (optional)
- [ ] Improved error handling
- [ ] API documentation (Swagger/OpenAPI)

### Phase 3: Production Ready (v1.2) - 1 Week

- [ ] Unit tests (70% coverage target)
- [ ] Integration tests for critical flows
- [ ] Performance optimization
- [ ] Production deployment setup
- [ ] Monitoring & alerting setup
- [ ] Database backup strategy

### Phase 4: Advanced Features (v2.0) - Future

- [ ] Comments system
- [ ] Real-time notifications (WebSocket)
- [ ] Advanced analytics
- [ ] Admin dashboard
- [ ] Migration to PostgreSQL (if needed)
- [ ] Caching layer (Redis)

---

## 6. Risiko & Mitigasi

| Risiko | Dampak | Kemungkinan | Mitigasi |
|--------|--------|-------------|----------|
| SQLite tidak scale untuk production | High | Medium | Design schema compatible dengan PostgreSQL, migrate later |
| JWT token compromise | High | Low | Short expiry, secure secret, HTTPS only in production |
| Prisma performance issues | Medium | Low | Use indexes, optimize queries, monitor slow queries |
| Security vulnerabilities | High | Medium | Regular dependency updates, security scanning, input validation |
| API breaking changes | Medium | Medium | Version API (/api/v1), deprecation warnings |
| Database corruption | High | Low | Regular backups, WAL mode for SQLite |

---

## 7. Testing Strategy

### 7.1 Testing Pyramid

```
        /\
       /  \      E2E Tests (Supertest)
      /----\     Critical user flows
     /      \
    /--------\   Integration Tests
   /          \  Controllers + Services
  /------------\
 /              \  Unit Tests
/----------------\ Utils, Validators, Guards
```

### 7.2 Test Coverage by Layer

| Layer | What to Test | Tools | Target |
|-------|--------------|-------|--------|
| **Utils** | Validators, formatters | Vitest | 90% |
| **Guards** | Auth guards, role checks | Vitest | 90% |
| **Services** | Business logic | Vitest | 80% |
| **Controllers** | Request/response handling | Supertest | 70% |
| **E2E Flows** | Complete user flows | Supertest | Critical paths |

### 7.3 Critical Test Scenarios

1. **Authentication Flow**
   - Register new user
   - Login with valid credentials
   - Login with invalid credentials
   - Access protected route without token
   - Access protected route with valid token
   - Access protected route with insufficient role

2. **Article Management Flow**
   - Journalist creates article
   - Journalist updates own article
   - Journalist cannot update other's article
   - Editor can update any article
   - Editor approves article
   - Editor rejects article with reason

3. **Editor Review Flow**
   - Get pending articles
   - Approve article → status change
   - Reject article → status change + reason
   - Approved article appears in public list

---

## 8. Deployment

### 8.1 Development Setup

```bash
# Install dependencies
yarn install

# Setup database
yarn prisma migrate dev
yarn prisma db seed

# Start development server
yarn dev
```

### 8.2 Production Build

```bash
# Build TypeScript
yarn build

# Run migrations
yarn prisma migrate deploy

# Start production server
yarn start
```

### 8.3 Docker Deployment (Optional)

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --production

COPY . .
RUN yarn build
RUN yarn prisma generate

EXPOSE 3001

CMD ["yarn", "start"]
```

---

## 9. Success Metrics

### 9.1 Performance Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| API Response Time (p95) | < 200ms | Prometheus/Grafana |
| Database Query Time (p95) | < 100ms | Prisma logs |
| Error Rate | < 1% | Error logging |
| Uptime | > 99.5% | Health checks |

### 9.2 Business Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Active Users (DAU) | Track | User activity logs |
| Articles Published | Track | Article creation rate |
| API Calls per Day | Track | Request logging |
| Average Session Duration | Track | Analytics |

---

## 10. Resources

### Documentation
- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [JWT.io](https://jwt.io/)
- [Zod Documentation](https://zod.dev/)

### Tools
- [Prisma Studio](https://www.prisma.io/studio) - Database GUI
- [Postman/Insomnia](https://insomnia.rest/) - API Testing
- [SQLite Browser](https://sqlitebrowser.org/) - Database Browser

### Best Practices
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Prisma Performance](https://www.prisma.io/docs/guides/performance-and-optimization)
- [Node.js Production Checklist](https://nodejs.org/en/docs/guides)

---

**Last Updated:** 2026-03-01  
**Version:** 1.0  
**Status:** Ready for Implementation  
**Next Step:** Backend Implementation Sprint

---

## Appendix A: Frontend Integration Checklist

Setelah backend selesai, update frontend:

1. [ ] Update `.env` - Set `VITE_USE_REAL_API=true`
2. [ ] Update `.env` - Set `VITE_API_URL=http://localhost:3001/api`
3. [ ] Test login dengan backend real
4. [ ] Test semua role (reader, journalist, editor)
5. [ ] Test semua CRUD operations
6. [ ] Verify error handling
7. [ ] Test protected routes
8. [ ] Monitor API logs untuk issues

---

## Appendix B: Database Seed Script

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create users
  const hashedPassword = await bcrypt.hash('password', 10);

  const reader = await prisma.user.upsert({
    where: { email: 'reader@example.com' },
    update: {},
    create: {
      email: 'reader@example.com',
      password: hashedPassword,
      name: 'John Reader',
      role: 'READER',
    },
  });

  const journalist = await prisma.user.upsert({
    where: { email: 'journalist@example.com' },
    update: {},
    create: {
      email: 'journalist@example.com',
      password: hashedPassword,
      name: 'Jane Journalist',
      role: 'JOURNALIST',
    },
  });

  const editor = await prisma.user.upsert({
    where: { email: 'editor@example.com' },
    update: {},
    create: {
      email: 'editor@example.com',
      password: hashedPassword,
      name: 'Bob Editor',
      role: 'EDITOR',
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'technology' },
      update: {},
      create: { name: 'Technology', slug: 'technology' },
    }),
    prisma.category.upsert({
      where: { slug: 'business' },
      update: {},
      create: { name: 'Business', slug: 'business' },
    }),
    prisma.category.upsert({
      where: { slug: 'sports' },
      update: {},
      create: { name: 'Sports', slug: 'sports' },
    }),
  ]);

  console.log({ reader, journalist, editor, categories });
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
```
