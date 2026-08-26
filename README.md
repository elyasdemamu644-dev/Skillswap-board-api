# SkillSwap Board API

SkillSwap Board API using Node.js, Express.js, PostgreSQL and Prisma ORM.

## auther 

name:- Elyas demamu
id:- ets0489/17

## 1. Project Overview

SkillSwap is a public board where people can offer skills they can teach or request skills they want to learn. Users do not need accounts or authentication. Listings can contain multiple skills, and other public users can respond to listings.

## 2. Database Design

### Models

- **Listing** — stores public skill opportunities.
- **Skill** — stores reusable skill names.
- **ListingSkill** — junction model implementing the many-to-many relationship between listings and skills.
- **Response** — stores public responses to listings.

### Relationships

- Listing → Response: one-to-many.
- Listing ↔ Skill: many-to-many through ListingSkill.
- ListingSkill → Listing: many-to-one.
- ListingSkill → Skill: many-to-one.

### Text Diagram

```text
Listing 1 ───────< Response
   |
   | 1
   |
   |       many
   └────< ListingSkill >──── Skill
```

### Design Decision

Skills are separated from listings instead of being stored as comma-separated text. This allows one skill to be reused by many listings and makes skill filtering reliable. `ListingSkill` uses a composite primary key so the same listing/skill pair cannot be stored twice.

The `ListingType` enum represents the real domain rule that a listing is either `OFFERING` or `WANTED`. The second migration adds `ListingStatus` (`OPEN`/`CLOSED`) as a small schema improvement.

The `Listing` index on `(type, status, createdAt)` supports common filtering and newest-first listing queries.

## 3. Architecture

```text
HTTP Request
    ↓
Route
    ↓
Middleware / Validation
    ↓
Controller
    ↓
Service
    ↓
Prisma Client
    ↓
PostgreSQL
```

## 4. Folder Structure

```text
skillswap-board-api/
├── package.json
├── README.md
├── .env.example
├── .gitignore
├── prisma.config.ts
├── prisma/
│   ├── schema.prisma
│   ├── seed.js
│   └── migrations/
│       ├── 202608240001_initial/
│       │   └── migration.sql
│       └── 202608240002_add_listing_status/
│           └── migration.sql
└── src/
    ├── app.js
    ├── server.js
    ├── lib/
    │   └── prisma.js
    ├── routes/
    │   ├── listingRoutes.js
    │   └── skillRoutes.js
    ├── controllers/
    │   ├── listingController.js
    │   └── skillController.js
    ├── services/
    │   ├── listingService.js
    │   └── skillService.js
    └── middleware/
        ├── errorHandler.js
        ├── logger.js
        └── validation.js
```

## 5. Setup

### Requirements

- Node.js
- PostgreSQL
- npm

### Install

```bash
npm install
```

### Create PostgreSQL database

Create a database named:

```text
skillswap_board
```

Then copy `.env.example` to `.env` and replace the password:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/skillswap_board?schema=public"
PORT=3000
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Run migrations

```bash
npx prisma migrate dev
```

If the migration history is already present in the project, Prisma will apply the two committed migrations.

### Seed sample data

```bash
npx prisma db seed
```

### Start server

```bash
npm run dev
```

or:

```bash
npm start
```

API:

```text
http://localhost:3000
```

## 6. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/listings` | List, filter, search and paginate |
| GET | `/api/listings/:id` | Get one listing with related data |
| POST | `/api/listings` | Create listing |
| PATCH | `/api/listings/:id` | Update editable listing fields |
| DELETE | `/api/listings/:id` | Delete listing |
| GET | `/api/listings/:id/responses` | Get responses |
| POST | `/api/listings/:id/responses` | Create response |
| GET | `/api/skills` | List skills |

## 7. Filtering, Search and Pagination

Examples:

```text
GET /api/listings?type=OFFERING
GET /api/listings?skill=JavaScript
GET /api/listings?search=python
GET /api/listings?page=2&limit=10
GET /api/listings?type=WANTED&skill=Design&page=1&limit=10
```

Zero matching listings return HTTP 200 with an empty `data` array.

## 8. Example Requests

### Create listing

```json
{
  "title": "I can teach beginner Python",
  "description": "I can teach Python fundamentals and small projects.",
  "type": "OFFERING",
  "authorName": "Elyas",
  "contact": "elyas@example.com",
  "skillIds": [6]
}
```

### Create response

```json
{
  "name": "Hana",
  "message": "I would like to learn this skill."
}
```

### Update listing

```json
{
  "status": "CLOSED",
  "description": "This opportunity is now closed."
}
```

## 9. Testing Checklist

- Create multiple OFFERING and WANTED listings.
- Create and reuse skills.
- Create one listing with multiple skills.
- Get all listings.
- Get one listing.
- Request a missing listing.
- Filter by type.
- Filter by skill.
- Search.
- Combine filters.
- Test pagination.
- Create a response.
- Get responses.
- Try a response for a missing listing.
- Update a listing.
- Delete a listing.
- Send invalid request bodies.
- Send invalid route IDs.
- Request an unknown route.
- Inspect data in Prisma Studio or pgAdmin.

## 10. Useful Commands

```bash
npx prisma studio
npx prisma migrate dev
npx prisma generate
npx prisma db seed
npm run dev
```

## 11. Important Security Note

This assignment intentionally has no authentication. PATCH and DELETE are therefore unrestricted for classroom/local testing. A real public deployment should protect destructive operations with authentication or moderation.

## 12. Migration Explanation

The initial migration creates the Listing, Skill, ListingSkill and Response tables, the ListingType enum, primary keys, foreign keys, unique skill names, and useful indexes.

The second migration adds ListingStatus with `OPEN` and `CLOSED`, gives existing/new listings the `OPEN` default, and replaces the original listing index with `(type, status, createdAt)`.

## 13. Demonstration Explanation

A request such as:

```text
GET /api/listings?type=OFFERING&skill=JavaScript
```

travels through Express to the listings route. Validation middleware prepares the pagination values. The controller reads the query parameters and calls the listing service. The service creates a Prisma `where` object and calls `findMany` and `count`. Prisma translates those operations into SQL and PostgreSQL executes them. The service returns relational data, and the controller sends JSON back to the client.

This layered design keeps HTTP handling separate from database logic.
