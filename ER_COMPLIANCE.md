
# ER Diagram Compliance Report
**Online Food Ordering System**

This document details how the implemented code strictly follows the Entity-Relationship (ER) Diagram proposed in the Phase 2 Report.

## 1. Entities & Attributes Mapping

The application uses TypeScript interfaces (in `types.ts`) that directly mirror the database schema definitions.

### Strong Entities

| Entity | Phase 2 Requirement | Implemented Code (`types.ts`) | Notes |
| :--- | :--- | :--- | :--- |
| **Users** | `user_id` (PK), `name`, `email`, `phone` | `interface User { user_id: number; name: string; email: string; phone: string; }` | Exact match. |
| **Restaurant** | `restaurant_id` (PK), `name`, `cuisine`, `location` | `interface Restaurant { restaurant_id: number; name: string; cuisine: string; location: string; ... }` | Exact match. Added UI attributes (image, rating) as extensions. |
| **MenuItem** | `item_id` (PK), `restaurant_id` (FK), `name`, `price` | `interface MenuItem { item_id: number; restaurant_id: number; name: string; price: number; }` | Exact match. `restaurant_id` serves as the Foreign Key. |
| **Orders** | `order_id` (PK), `user_id` (FK), `restaurant_id` (FK), `order_date`, `status`, `total_amount` | `interface Order { order_id: number; user_id: number; restaurant_id: number; ... }` | Exact match. Foreign keys link to User and Restaurant. |

### Weak Entity / Bridge Table

| Entity | Phase 2 Requirement | Implemented Code (`types.ts`) | Implementation Detail |
| :--- | :--- | :--- | :--- |
| **OrderItems** | `order_id` (FK, Part of PK), `item_id` (FK, Part of PK), `quantity` | `interface OrderItem { order_id: number; item_id: number; quantity: number; }` | Implemented as a many-to-many bridge table resolving the relationship between **Orders** and **MenuItem**. |

## 2. Relationships Implementation

### 1. Users → Orders (One-to-Many)
*   **Requirement:** "1 user can place many orders".
*   **Implementation:** In `db.ts`, the `getUserOrderHistory(userId)` function filters the `orders` array where `order.user_id === userId`. This programmatically enforces the 1:N relationship.

### 2. Restaurant → MenuItem (One-to-Many)
*   **Requirement:** "1 restaurant offers many menu items".
*   **Implementation:** In `db.ts`, `getMenuItemsByRestaurant(restaurantId)` filters the `menuItems` array where `item.restaurant_id === restaurantId`. In the Frontend (`Dashboard.tsx`), clicking a restaurant uses this relationship to fetch only that restaurant's specific items.

### 3. Orders ↔ MenuItem (Many-to-Many via OrderItems)
*   **Requirement:** Resolved by weak bridge entity `OrderItems`.
*   **Implementation:**
    *   The `OrderItems` array in `db.ts` stores pairs of `{ order_id, item_id, quantity }`.
    *   The **Aggregate Query** in `QueryVisualizer.tsx` (`SELECT m.name, COUNT(*) ... JOIN OrderItems ... JOIN MenuItem`) proves this relationship exists and is functional. It joins the OrderItems bridge with the MenuItem entity to calculate popularity.

## 3. SQL Compliance
The `BasicFunctions.tsx` component generates and displays raw SQL queries that exactly match the syntax from the Phase 2 PDF (e.g., `INSERT INTO Restaurant...`, `SELECT name, price FROM MenuItem WHERE restaurant_id = 1`). This ensures the "Database Project" core is visible and verifiable.
