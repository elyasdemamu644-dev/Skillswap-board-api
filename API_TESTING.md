# API Testing Examples

Base URL: `http://localhost:3000`

## Health
GET `/api/health`

## Skills
GET `/api/skills`

## Listings
GET `/api/listings`
GET `/api/listings?type=OFFERING`
GET `/api/listings?skill=JavaScript`
GET `/api/listings?search=python`
GET `/api/listings?page=1&limit=2`

## Create
POST `/api/listings`

```json
{
  "title": "I can teach SQL",
  "description": "SQL joins, grouping and relational design.",
  "type": "OFFERING",
  "authorName": "Test User",
  "skillIds": [4]
}
```

## Responses
POST `/api/listings/1/responses`

```json
{
  "name": "Test Student",
  "message": "I am interested."
}
```

GET `/api/listings/1/responses`

## Update
PATCH `/api/listings/1`

```json
{
  "status": "CLOSED"
}
```

## Delete
DELETE `/api/listings/1`

## Edge Cases
- GET `/api/listings/abc` → 400
- GET `/api/listings/999999` → 404
- POST `/api/listings` with `{}` → 400
- GET `/api/unknown` → 404
