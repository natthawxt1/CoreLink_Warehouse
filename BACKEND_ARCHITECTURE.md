# Firstcraft WMS Backend Architecture Guide

**Project:** Firstcraft Digital Solution — Warehouse Management System  
**Frontend:** React 19 + Vite (Static)  
**Backend:** Node.js/Express (To be implemented)  
**Database:** PostgreSQL with Prisma ORM  
**Version:** 1.0  
**Date:** March 25, 2026

---

## Overview

This guide outlines the backend architecture for the Firstcraft WMS platform. The backend serves as the API layer that powers the frontend React application, handling authentication, inventory management, stock transfers, order fulfillment, and audit logging.

The architecture follows a **modular, RESTful API design** with clear separation of concerns:
- **Authentication Layer** — JWT-based 2FA/OTP verification
- **Business Logic Layer** — Inventory, transfer, and order operations
- **Data Access Layer** — Prisma ORM for database interactions
- **Audit Layer** — Immutable logging of all warehouse movements

---

## Technology Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Runtime** | Node.js 18+ | JavaScript server runtime |
| **Framework** | Express.js | HTTP API framework |
| **Database** | PostgreSQL 14+ | Relational data storage |
| **ORM** | Prisma | Type-safe database client |
| **Auth** | JWT + bcrypt | Token-based authentication |
| **Validation** | Zod/Joi | Request schema validation |
| **Logging** | Winston/Pino | Structured logging |
| **Testing** | Jest/Vitest | Unit and integration tests |
| **Deployment** | Docker | Containerization |

---

## API Architecture

### Base URL
```
https://api.firstcraft-wms.com/api/v1
```

### Authentication
All endpoints (except `/auth/*`) require a valid JWT token in the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

### Response Format
All API responses follow a consistent JSON structure:
```json
{
  "success": true,
  "data": { /* endpoint-specific data */ },
  "message": "Operation successful",
  "timestamp": "2026-03-25T10:30:00Z"
}
```

Error responses:
```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Invalid quantity provided",
  "details": { /* field-specific errors */ },
  "timestamp": "2026-03-25T10:30:00Z"
}
```

---

## Core API Endpoints

### 1. Authentication Module (`/auth`)

Handles user login, 2FA verification, and token management.

#### POST `/auth/login`
**Purpose:** Initiate login with email or phone  
**Request:**
```json
{
  "email": "admin@firstcraft.co.th",
  "password": "secure_password",
  "method": "email" // or "phone"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "sess_abc123",
    "requiresOtp": true,
    "otpSentTo": "admin@firstcraft.co.th"
  }
}
```

#### POST `/auth/verify-otp`
**Purpose:** Verify OTP and issue JWT token  
**Request:**
```json
{
  "sessionId": "sess_abc123",
  "otp": "123456"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "email": "admin@firstcraft.co.th",
      "name": "Admin User",
      "role": "ADMIN"
    }
  }
}
```

#### POST `/auth/refresh`
**Purpose:** Refresh expired JWT token  
**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### POST `/auth/logout`
**Purpose:** Invalidate token and end session

---

### 2. Inventory Management Module (`/inventory`)

Manages real-time stock levels, location-based inventory, and item master data.

#### GET `/inventory/items`
**Purpose:** List all items with current stock levels  
**Query Parameters:**
- `category` — Filter by category (GPU, CPU, RAM, SSD)
- `search` — Search by SKU or name
- `page` — Pagination (default: 1)
- `limit` — Items per page (default: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": 1,
        "sku": "GPU-NV-4090-24G",
        "name": "NVIDIA RTX 4090 24GB",
        "category": "GPU",
        "quantity": 32,
        "reorderPoint": 5,
        "locations": [
          { "locationId": 1, "code": "A-01", "quantity": 32, "capacity": 32 }
        ]
      }
    ],
    "total": 45,
    "page": 1
  }
}
```

#### GET `/inventory/locations`
**Purpose:** List all warehouse locations with capacity and stock  
**Response:**
```json
{
  "success": true,
  "data": {
    "locations": [
      {
        "id": 1,
        "code": "A-01",
        "zone": "Zone A",
        "type": "GPU Storage",
        "capacity": 32,
        "currentStock": 32,
        "utilization": 100,
        "items": [
          { "itemId": 1, "sku": "GPU-NV-4090-24G", "name": "NVIDIA RTX 4090 24GB", "quantity": 32 }
        ]
      }
    ]
  }
}
```

#### GET `/inventory/locations/:id`
**Purpose:** Get detailed location info with all items and history  
**Response:**
```json
{
  "success": true,
  "data": {
    "location": { /* location details */ },
    "items": [ /* items in this location */ ],
    "recentMovements": [ /* last 10 transfers/picks */ ]
  }
}
```

#### POST `/inventory/adjust`
**Purpose:** Manual stock adjustment (requires SUPERVISOR role)  
**Request:**
```json
{
  "itemId": 1,
  "locationId": 1,
  "quantity": 5,
  "reason": "COUNTED", // COUNTED, DAMAGE, RETURN
  "notes": "Physical count verification"
}
```

#### PATCH `/inventory/items/:id`
**Purpose:** Update item master data (reorder point, category, etc.)

---

### 3. Stock Receiving Module (`/receiving`)

Handles incoming goods from suppliers with PO linking and automatic stock updates.

#### GET `/receiving/purchase-orders`
**Purpose:** List pending purchase orders  
**Response:**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": 1,
        "poNumber": "PO-2026-001",
        "supplier": "NVIDIA Distributor",
        "expectedDate": "2026-03-26",
        "items": [
          { "itemId": 1, "sku": "GPU-NV-4090-24G", "quantity": 50 }
        ],
        "status": "PENDING"
      }
    ]
  }
}
```

#### POST `/receiving/receive-goods`
**Purpose:** Record goods receipt and create ItemLocation entries  
**Request:**
```json
{
  "poNumber": "PO-2026-001",
  "items": [
    {
      "itemId": 1,
      "quantity": 50,
      "locationId": 1
    }
  ],
  "notes": "All items inspected and verified"
}
```
**Backend Actions:**
1. Validate PO exists and is pending
2. Create Log entry with action: `RECEIVED`
3. Update ItemLocation quantity
4. Create Log entry with action: `PUTAWAY`
5. Return success with updated inventory

---

### 4. Inventory Transfer Module (`/transfers`)

Manages internal stock movements between locations with approval workflow.

#### GET `/transfers`
**Purpose:** List all transfers with filtering  
**Query Parameters:**
- `status` — PENDING, APPROVED, IN_PROGRESS, COMPLETED
- `reason` — REBALANCE, CONSOLIDATION, DAMAGE, AUDIT, RELOCATION
- `fromDate`, `toDate` — Date range filter

**Response:**
```json
{
  "success": true,
  "data": {
    "transfers": [
      {
        "id": 1,
        "transferNumber": "TRF-2026-00001",
        "fromLocationId": 1,
        "toLocationId": 2,
        "itemId": 1,
        "quantity": 5,
        "reason": "REBALANCE",
        "status": "COMPLETED",
        "initiatedBy": { "id": 1, "name": "John Admin" },
        "approvedBy": { "id": 2, "name": "Sarah Supervisor" },
        "createdAt": "2026-03-24T10:15:00Z",
        "completedAt": "2026-03-24T14:30:00Z"
      }
    ]
  }
}
```

#### POST `/transfers`
**Purpose:** Create new transfer request (status: PENDING)  
**Request:**
```json
{
  "fromLocationId": 1,
  "toLocationId": 2,
  "itemId": 1,
  "quantity": 5,
  "reason": "REBALANCE"
}
```
**Backend Actions:**
1. Validate locations exist and are different
2. Validate source location has sufficient stock
3. Create Transfer record with status: `PENDING`
4. Create Log entry with action: `TRANSFERRED`
5. Return transfer details

#### PATCH `/transfers/:id/approve`
**Purpose:** Approve transfer (requires SUPERVISOR role)  
**Backend Actions:**
1. Update Transfer status to `APPROVED`
2. Log approval with user ID
3. Send notification to warehouse staff

#### PATCH `/transfers/:id/complete`
**Purpose:** Mark transfer as completed  
**Backend Actions:**
1. Validate transfer is in `IN_PROGRESS` status
2. Deduct quantity from source ItemLocation
3. Add quantity to destination ItemLocation
4. Update Transfer status to `COMPLETED`
5. Create Log entries for both locations

---

### 5. Picking & Shipping Module (`/picking`)

Manages order fulfillment with pick list generation and shipping.

#### GET `/picking/pick-lists`
**Purpose:** Get pending pick lists for orders  
**Response:**
```json
{
  "success": true,
  "data": {
    "pickLists": [
      {
        "orderId": 1,
        "orderNumber": "ORD-2026-001",
        "items": [
          {
            "itemId": 1,
            "sku": "GPU-NV-4090-24G",
            "quantity": 2,
            "pickedQty": 0,
            "locations": [
              { "locationId": 1, "code": "A-01", "availableQty": 2 }
            ]
          }
        ],
        "status": "PICKING"
      }
    ]
  }
}
```

#### PATCH `/picking/pick-item`
**Purpose:** Mark item as picked from location  
**Request:**
```json
{
  "orderLineId": 1,
  "locationId": 1,
  "quantity": 2
}
```
**Backend Actions:**
1. Validate order line exists and quantity matches
2. Deduct from ItemLocation
3. Update OrderLine.pickedQty
4. Create Log entry with action: `PICKED`
5. Check if order is fully picked → update Order status to `PACKED`

#### PATCH `/picking/ship-order/:orderId`
**Purpose:** Mark order as shipped  
**Backend Actions:**
1. Validate all items are picked
2. Update Order status to `SHIPPED`
3. Generate shipping label/tracking
4. Create Log entries for all picked items

---

### 6. Cycle Count Module (`/cycle-count`)

Manages physical inventory verification and variance reporting.

#### POST `/cycle-count/start`
**Purpose:** Start a cycle count session for a zone  
**Request:**
```json
{
  "zone": "Zone A",
  "countedBy": 1
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "countSessionId": "count_abc123",
    "zone": "Zone A",
    "locations": [ /* all locations in zone */ ]
  }
}
```

#### POST `/cycle-count/record-count`
**Purpose:** Record physical count for an item at a location  
**Request:**
```json
{
  "countSessionId": "count_abc123",
  "locationId": 1,
  "itemId": 1,
  "physicalCount": 30
}
```
**Backend Actions:**
1. Compare physicalCount with system quantity
2. Calculate variance
3. Create Log entry with action: `COUNTED`
4. Flag high variances for investigation

#### POST `/cycle-count/complete`
**Purpose:** Complete cycle count and generate variance report  
**Response:**
```json
{
  "success": true,
  "data": {
    "countSessionId": "count_abc123",
    "zone": "Zone A",
    "totalItems": 45,
    "itemsWithVariance": 3,
    "variances": [
      {
        "itemId": 1,
        "sku": "GPU-NV-4090-24G",
        "locationId": 1,
        "systemQty": 32,
        "physicalQty": 30,
        "variance": -2,
        "variancePercent": -6.25
      }
    ]
  }
}
```

---

### 7. Audit & Reporting Module (`/reports`)

Provides analytics, dashboards, and compliance reporting.

#### GET `/reports/inventory-summary`
**Purpose:** Get overall inventory health metrics  
**Response:**
```json
{
  "success": true,
  "data": {
    "totalItems": 45,
    "totalCapacity": 788,
    "totalStock": 285,
    "utilizationPercent": 36,
    "lowStockItems": 3,
    "overStockItems": 1,
    "byCategory": {
      "GPU": { "quantity": 80, "capacity": 200 },
      "CPU": { "quantity": 120, "capacity": 250 },
      "RAM": { "quantity": 60, "capacity": 200 },
      "SSD": { "quantity": 25, "capacity": 138 }
    }
  }
}
```

#### GET `/reports/movement-history`
**Purpose:** Get audit trail of all inventory movements  
**Query Parameters:**
- `itemId` — Filter by item
- `locationId` — Filter by location
- `action` — Filter by action type
- `fromDate`, `toDate` — Date range
- `userId` — Filter by user

**Response:**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": 1,
        "action": "RECEIVED",
        "itemId": 1,
        "locationId": 1,
        "quantity": 50,
        "user": { "id": 1, "name": "John Admin" },
        "reference": "PO-2026-001",
        "createdAt": "2026-03-24T10:15:00Z"
      }
    ],
    "total": 234
  }
}
```

#### GET `/reports/transfer-analytics`
**Purpose:** Get transfer statistics and performance metrics  
**Response:**
```json
{
  "success": true,
  "data": {
    "totalTransfers": 45,
    "completedTransfers": 40,
    "pendingTransfers": 3,
    "averageCompletionTime": "2.5 hours",
    "byReason": {
      "REBALANCE": 25,
      "CONSOLIDATION": 12,
      "DAMAGE": 5,
      "AUDIT": 3
    }
  }
}
```

---

## Data Flow Diagrams

### Stock Receiving Flow
```
Supplier → Purchase Order → Receiving Module
                              ↓
                        Validate PO
                              ↓
                        Create Log (RECEIVED)
                              ↓
                        Update ItemLocation
                              ↓
                        Create Log (PUTAWAY)
                              ↓
                        Inventory Updated ✓
```

### Transfer Workflow
```
Warehouse Staff → Create Transfer (PENDING)
                        ↓
                  Supervisor Approval
                        ↓
                  Transfer (APPROVED)
                        ↓
                  Staff Executes Transfer
                        ↓
                  Update ItemLocations
                        ↓
                  Transfer (COMPLETED)
                        ↓
                  Log Entry Created ✓
```

### Order Fulfillment Flow
```
Customer Order → Create OrderLine
                        ↓
                  Generate Pick List
                        ↓
                  Staff Picks Items
                        ↓
                  Update ItemLocation
                        ↓
                  Create Log (PICKED)
                        ↓
                  Order Status: PACKED
                        ↓
                  Generate Shipping Label
                        ↓
                  Order Status: SHIPPED ✓
```

---

## Error Handling

All API errors follow a consistent format with specific error codes:

| Error Code | HTTP Status | Description |
|-----------|------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid request parameters |
| `UNAUTHORIZED` | 401 | Missing or invalid JWT token |
| `FORBIDDEN` | 403 | Insufficient permissions for action |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Business logic conflict (e.g., insufficient stock) |
| `INTERNAL_ERROR` | 500 | Server error |

**Example Error Response:**
```json
{
  "success": false,
  "error": "CONFLICT",
  "message": "Insufficient stock in location A-01",
  "details": {
    "available": 2,
    "requested": 5
  }
}
```

---

## Authentication & Authorization

### JWT Token Structure
```json
{
  "sub": "1",
  "email": "admin@firstcraft.co.th",
  "name": "Admin User",
  "role": "ADMIN",
  "iat": 1711353000,
  "exp": 1711356600
}
```

### Role-Based Access Control (RBAC)

| Role | Permissions |
|------|------------|
| **ADMIN** | All operations, user management, system settings |
| **SUPERVISOR** | Approve transfers, view reports, manage staff |
| **STAFF** | Receiving, picking, transfers (pending), cycle count |

---

## Database Schema Integration

The backend uses the Prisma schema defined in `DATABASE_SCHEMA.md`. Key models:

- **User** — Authentication and authorization
- **Item** — Product master data
- **Location** — Warehouse structure
- **ItemLocation** — Real-time inventory (source of truth)
- **Transfer** — Internal stock movements
- **Order/OrderLine** — Customer orders
- **Log** — Immutable audit trail

---

## Implementation Checklist

- [ ] Set up Express.js server with middleware (auth, logging, error handling)
- [ ] Implement JWT authentication with 2FA/OTP verification
- [ ] Create database connection and Prisma client initialization
- [ ] Implement all `/auth` endpoints
- [ ] Implement all `/inventory` endpoints
- [ ] Implement all `/receiving` endpoints
- [ ] Implement all `/transfers` endpoints with approval workflow
- [ ] Implement all `/picking` endpoints
- [ ] Implement all `/cycle-count` endpoints
- [ ] Implement all `/reports` endpoints
- [ ] Add request validation with Zod/Joi
- [ ] Add structured logging with Winston/Pino
- [ ] Add comprehensive error handling
- [ ] Add unit tests for business logic
- [ ] Add integration tests for API endpoints
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Deploy to production environment

---

## Frontend-Backend Integration Points

The React frontend communicates with the backend via the following base endpoints:

| Frontend Page | Backend Endpoints |
|--------------|------------------|
| Login | `POST /auth/login`, `POST /auth/verify-otp` |
| Dashboard | `GET /reports/inventory-summary`, `GET /transfers` |
| Inventory | `GET /inventory/locations`, `GET /inventory/items` |
| Receiving | `GET /receiving/purchase-orders`, `POST /receiving/receive-goods` |
| Transfer | `GET /transfers`, `POST /transfers`, `PATCH /transfers/:id/approve` |
| Picking | `GET /picking/pick-lists`, `PATCH /picking/pick-item` |
| Reports | `GET /reports/*` endpoints |

---

## Security Considerations

1. **Authentication** — JWT tokens with short expiration (15 min) and refresh tokens (7 days)
2. **Authorization** — Role-based access control on all endpoints
3. **Input Validation** — Strict schema validation on all requests
4. **Rate Limiting** — Implement rate limiting to prevent abuse
5. **HTTPS** — All endpoints must use HTTPS in production
6. **CORS** — Configure CORS to allow only trusted frontend domains
7. **SQL Injection** — Prisma ORM prevents SQL injection by default
8. **Audit Logging** — All mutations logged to Log table with user ID and timestamp
9. **Data Encryption** — Encrypt sensitive data (passwords, phone numbers) at rest

---

## Performance Optimization

- **Database Indexes** — Strategic indexes on frequently queried columns (see DATABASE_SCHEMA.md)
- **Caching** — Cache inventory summary and location data with 5-min TTL
- **Pagination** — Implement pagination on all list endpoints (default: 20 items/page)
- **Query Optimization** — Use Prisma `select` to fetch only required fields
- **Connection Pooling** — Use connection pool for database connections
- **CDN** — Serve static assets (images, logos) via CDN

---

## Deployment Architecture

```
Frontend (React)
    ↓ (HTTPS)
API Gateway / Load Balancer
    ↓
Express.js Server (Node.js)
    ↓
PostgreSQL Database
    ↓
Backup & Replication
```

---

## Document Information

**Author:** Manus AI  
**Created:** March 25, 2026  
**Status:** Active  
**Version:** 1.0

For questions or architecture updates, contact the development team.
