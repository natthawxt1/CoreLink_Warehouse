# Firstcraft WMS Database Schema

**Project:** Firstcraft Digital Solution — Warehouse Management System  
**Version:** 1.0  
**Last Updated:** March 25, 2026  
**Database:** PostgreSQL with Prisma ORM

---

## Overview

This document defines the complete data model for the Firstcraft WMS platform. The schema is designed to track IT hardware inventory (GPU, CPU, RAM, SSD) across multiple warehouse locations with real-time stock management, movement history, and order fulfillment capabilities.

---

## Core Models

### 1. User

Represents warehouse staff and administrators with authentication credentials.

```prisma
model User {
  id        Int       @id @default(autoincrement())
  email     String    @unique
  phone     String?   @unique
  password  String    // Hash using bcrypt
  name      String
  role      UserRole  @default(STAFF)
  isActive  Boolean   @default(true)
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  logs   Log[]
  orders Order[]

  @@index([email])
  @@index([role])
}

enum UserRole {
  ADMIN
  SUPERVISOR
  STAFF
}
```

**Purpose:** Authentication, authorization, and audit trail tracking.

---

### 2. Item

Represents IT hardware products with SKU and specifications.

```prisma
model Item {
  id          Int      @id @default(autoincrement())
  sku         String   @unique
  name        String
  description String?
  category    String   // GPU, CPU, RAM, SSD
  quantity    Int      @default(0) // Total across all locations
  reorderPoint Int     @default(5)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  itemLocations ItemLocation[]
  logs          Log[]
  orderLines    OrderLine[]

  @@index([sku])
  @@index([category])
}
```

**Purpose:** Master product catalog with reorder thresholds.

---

### 3. Location

Represents physical warehouse storage zones and shelves.

```prisma
model Location {
  id        Int      @id @default(autoincrement())
  code      String   @unique // e.g., "A-01", "B-02"
  zone      String   // Zone A, Zone B, Zone C, Zone D
  type      String   // GPU Storage, CPU Storage, RAM Storage, SSD Storage
  capacity  Int      // Max units this location can hold
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  itemLocations ItemLocation[]
  logs          Log[]
  transfersFrom Transfer[] @relation("fromLocation")
  transfersTo   Transfer[] @relation("toLocation")

  @@index([zone])
  @@index([code])
}
```

**Purpose:** Define warehouse physical structure and capacity constraints.

---

### 4. ItemLocation

Tracks stock quantity at each location (inventory snapshot).

```prisma
model ItemLocation {
  id         Int      @id @default(autoincrement())
  itemId     Int
  locationId Int
  quantity   Int      @default(0)
  lastUpdated DateTime @updatedAt

  item     Item     @relation(fields: [itemId], references: [id], onDelete: Cascade)
  location Location @relation(fields: [locationId], references: [id], onDelete: Cascade)

  @@unique([itemId, locationId])
  @@index([itemId])
  @@index([locationId])
}
```

**Purpose:** Real-time inventory per location. This is the source of truth for stock availability.

---

### 5. Log

Immutable audit trail for all inventory movements.

```prisma
model Log {
  id         Int       @id @default(autoincrement())
  userId     Int
  itemId     Int
  locationId Int
  quantity   Int
  action     LogAction
  reference  String?   // PO#, Transfer#, etc.
  notes      String?
  createdAt  DateTime  @default(now())

  user     User     @relation(fields: [userId], references: [id])
  item     Item     @relation(fields: [itemId], references: [id])
  location Location @relation(fields: [locationId], references: [id])

  @@index([userId])
  @@index([itemId])
  @@index([locationId])
  @@index([action])
  @@index([createdAt])
}

enum LogAction {
  RECEIVED      // Goods receipt from supplier
  PUTAWAY       // Stock placed in location
  PICKED        // Stock removed for order
  TRANSFERRED   // Stock moved between locations
  ADJUSTED      // Manual count adjustment
  COUNTED       // Cycle count verification
  RETURNED      // Stock returned to supplier
}
```

**Purpose:** Complete audit trail for compliance, traceability, and reconciliation.

---

### 6. Transfer

Tracks internal stock movements between locations.

```prisma
model Transfer {
  id              Int            @id @default(autoincrement())
  transferNumber  String         @unique // e.g., "TRF-2026-00001"
  fromLocationId  Int
  toLocationId    Int
  itemId          Int
  quantity        Int
  reason          TransferReason
  status          TransferStatus @default(PENDING)
  initiatedBy     Int
  approvedBy      Int?
  completedAt     DateTime?
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  fromLocation Location @relation("fromLocation", fields: [fromLocationId], references: [id])
  toLocation   Location @relation("toLocation", fields: [toLocationId], references: [id])
  item         Item     @relation(fields: [itemId], references: [id])
  initiator    User     @relation("initiator", fields: [initiatedBy], references: [id])
  approver     User?    @relation("approver", fields: [approvedBy], references: [id])

  @@index([fromLocationId])
  @@index([toLocationId])
  @@index([itemId])
  @@index([status])
  @@index([createdAt])
}

enum TransferReason {
  REBALANCE       // Redistribute stock across zones
  CONSOLIDATION   // Merge partial quantities
  DAMAGE          // Move damaged items to quarantine
  AUDIT           // Move for cycle count verification
  RELOCATION      // Zone reorganization
  OTHER
}

enum TransferStatus {
  PENDING         // Awaiting approval
  APPROVED        // Approved, ready to execute
  IN_PROGRESS     // Transfer in progress
  COMPLETED       // Transfer finished
  CANCELLED       // Transfer cancelled
}
```

**Purpose:** Track all internal stock movements with full audit trail and approval workflow.

---

### 7. Order

Purchase orders from customers or internal requests.

```prisma
model Order {
  id        Int         @id @default(autoincrement())
  orderNumber String     @unique // e.g., "ORD-2026-00001"
  userId    Int
  status    OrderStatus @default(PENDING)
  totalQty  Int
  notes     String?
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt

  user  User        @relation(fields: [userId], references: [id])
  lines OrderLine[]

  @@index([userId])
  @@index([status])
  @@index([createdAt])
}

enum OrderStatus {
  PENDING         // Order created, awaiting picking
  PICKING         // Items being picked from warehouse
  PACKED          // Items packed and ready to ship
  SHIPPED         // Order dispatched
  DELIVERED       // Order received by customer
  CANCELLED       // Order cancelled
}
```

**Purpose:** Track customer/internal orders through fulfillment lifecycle.

---

### 8. OrderLine

Individual line items within an order.

```prisma
model OrderLine {
  id        Int @id @default(autoincrement())
  orderId   Int
  itemId    Int
  quantity  Int
  pickedQty Int @default(0)

  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
  item  Item  @relation(fields: [itemId], references: [id])

  @@unique([orderId, itemId])
  @@index([orderId])
  @@index([itemId])
}
```

**Purpose:** Detailed line-item tracking for orders with picking status.

---

## Data Relationships

### Inventory Flow

```
Supplier → Receiving → Item (quantity updated)
                    ↓
                   Log (RECEIVED)
                    ↓
            ItemLocation (stock placed)
                    ↓
                   Log (PUTAWAY)
```

### Stock Movement

```
ItemLocation (Location A)
        ↓
    Transfer (PENDING → APPROVED → IN_PROGRESS → COMPLETED)
        ↓
ItemLocation (Location B)
        ↓
Log (TRANSFERRED)
```

### Order Fulfillment

```
Order (PENDING)
        ↓
    OrderLine (picking list)
        ↓
ItemLocation (stock deducted)
        ↓
Log (PICKED)
        ↓
Order (PACKED → SHIPPED → DELIVERED)
```

---

## Key Constraints & Rules

| Constraint | Rule | Reason |
|-----------|------|--------|
| **ItemLocation Uniqueness** | One record per (Item, Location) pair | Prevents duplicate stock entries |
| **Transfer Approval** | Transfers require supervisor approval before execution | Audit and control |
| **Log Immutability** | Logs are append-only, never deleted | Compliance and traceability |
| **Capacity Enforcement** | ItemLocation.quantity ≤ Location.capacity | Prevents overstocking |
| **Reorder Alert** | Alert when Item.quantity < Item.reorderPoint | Automatic procurement trigger |
| **Transfer Validation** | fromLocationId ≠ toLocationId | Prevents self-transfers |

---

## Indexes for Performance

The schema includes strategic indexes on frequently queried columns:

- **User:** `email`, `role` (authentication, role-based access)
- **Item:** `sku`, `category` (search, filtering)
- **Location:** `zone`, `code` (location lookup)
- **ItemLocation:** `itemId`, `locationId` (inventory queries)
- **Log:** `userId`, `itemId`, `locationId`, `action`, `createdAt` (audit trail filtering)
- **Transfer:** `fromLocationId`, `toLocationId`, `itemId`, `status`, `createdAt` (movement tracking)
- **Order:** `userId`, `status`, `createdAt` (order history, status filtering)

---

## Enums Reference

### UserRole
- **ADMIN** — Full system access, user management
- **SUPERVISOR** — Approval authority, reports access
- **STAFF** — Basic warehouse operations

### LogAction
- **RECEIVED** — Goods receipt from supplier
- **PUTAWAY** — Stock placed in warehouse location
- **PICKED** — Stock removed for order fulfillment
- **TRANSFERRED** — Stock moved between locations
- **ADJUSTED** — Manual inventory adjustment
- **COUNTED** — Cycle count verification
- **RETURNED** — Stock returned to supplier

### TransferReason
- **REBALANCE** — Redistribute stock across zones for optimization
- **CONSOLIDATION** — Merge partial quantities to free locations
- **DAMAGE** — Move damaged items to quarantine zone
- **AUDIT** — Move items for cycle count verification
- **RELOCATION** — Zone reorganization or restructuring
- **OTHER** — Custom reason

### TransferStatus
- **PENDING** — Awaiting supervisor approval
- **APPROVED** — Approved, ready to execute
- **IN_PROGRESS** — Transfer currently being executed
- **COMPLETED** — Transfer finished successfully
- **CANCELLED** — Transfer cancelled

### OrderStatus
- **PENDING** — Order created, awaiting picking
- **PICKING** — Items being picked from warehouse
- **PACKED** — Items packed, ready to ship
- **SHIPPED** — Order dispatched to customer
- **DELIVERED** — Order received by customer
- **CANCELLED** — Order cancelled

---

## Migration Notes

### From Current State

If migrating from an existing system, follow this sequence:

1. **Create base tables** — User, Item, Location
2. **Populate ItemLocation** — Scan current warehouse and create inventory records
3. **Create historical logs** — Backfill Log table with past movements (optional)
4. **Enable Transfer workflow** — Activate transfer approval process
5. **Link Orders** — Connect existing orders to OrderLine records

### Prisma Commands

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name initial_schema

# Seed test data (optional)
npx prisma db seed

# View database in Prisma Studio
npx prisma studio
```

---

## API Endpoints (Backend Implementation)

The following endpoints should be implemented to support the frontend:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/inventory/locations` | List all locations with stock |
| GET | `/api/inventory/locations/:id` | Get location details and items |
| POST | `/api/inventory/adjust` | Manual stock adjustment |
| GET | `/api/transfers` | List all transfers |
| POST | `/api/transfers` | Create new transfer request |
| PATCH | `/api/transfers/:id/approve` | Approve transfer |
| PATCH | `/api/transfers/:id/complete` | Mark transfer as completed |
| GET | `/api/orders` | List orders |
| POST | `/api/orders` | Create new order |
| PATCH | `/api/orders/:id/status` | Update order status |
| GET | `/api/logs` | Audit trail |
| GET | `/api/reports/inventory` | Inventory analytics |

---

## Security Considerations

1. **Authentication** — Use JWT tokens with 2FA for admin access
2. **Authorization** — Role-based access control (RBAC) on all endpoints
3. **Audit Logging** — All mutations logged to Log table with user ID
4. **Data Validation** — Validate quantities, locations, and transfers on backend
5. **Soft Deletes** — Consider soft-delete for Items/Locations instead of hard delete
6. **Rate Limiting** — Implement rate limiting on API endpoints
7. **Encryption** — Encrypt sensitive data (phone numbers, passwords)

---

## Future Enhancements

- **Barcode/QR Integration** — Scan barcodes for automatic stock updates
- **Real-time Notifications** — WebSocket alerts for low stock, transfers
- **Multi-warehouse Support** — Extend Location model with warehouse hierarchy
- **Predictive Analytics** — Forecast demand based on historical orders
- **Integration APIs** — Connect with ERP, e-commerce platforms
- **Mobile App** — Native iOS/Android for warehouse staff

---

## Document Information

**Author:** Manus AI  
**Created:** March 25, 2026  
**Status:** Active  
**Version:** 1.0

For questions or schema updates, contact the development team.
