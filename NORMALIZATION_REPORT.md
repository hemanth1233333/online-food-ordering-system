
# Database Normalization Report
**Online Food Ordering System**

## Normalization Audit (3NF)

This system follows strict **Third Normal Form (3NF)** standards to ensure data integrity and reduce redundancy.

### 1. First Normal Form (1NF)
*   **Criterion**: Columns contain atomic values. No repeating groups.
*   **Compliance**: 
    *   `Users`, `Restaurant`, `MenuItem` tables have single values per column (e.g., `location` is a string, not a list).
    *   The relationship between Orders and Items is handled by the `OrderItems` bridge table, rather than a comma-separated list of items in the `Orders` table.

### 2. Second Normal Form (2NF)
*   **Criterion**: Must be in 1NF. Non-key attributes must depend on the *entire* Primary Key.
*   **Compliance**:
    *   **MenuItem**: `price` and `name` depend on `item_id`.
    *   **OrderItems** (Composite Key `order_id` + `item_id`): `quantity` depends on the specific combination of an order and an item.

### 3. Third Normal Form (3NF)
*   **Criterion**: Must be in 2NF. No transitive dependencies (non-key attributes should not depend on other non-key attributes).
*   **Violation Fixed**: 
    *   *Previous Design*: `Order` table contained `transaction_ref`, `payment_method`, and `payment_status`. However, `payment_status` is functionally dependent on `transaction_ref` (the payment event), not strictly the `order_id`.
    *   *Corrected Design*: 
        *   Removed payment fields from `Order`.
        *   Created new `Payment` entity with `payment_id` (PK) and `order_id` (FK).
        *   Now, `transaction_ref` and `status` exist solely in the `Payment` table.

### Schema Summary

**Users**
*   `user_id` (PK)
*   `name`, `email`, `phone`

**Restaurant**
*   `restaurant_id` (PK)
*   `name`, `cuisine`, `location`

**MenuItem**
*   `item_id` (PK)
*   `restaurant_id` (FK)
*   `name`, `price`

**Orders**
*   `order_id` (PK)
*   `user_id` (FK)
*   `restaurant_id` (FK)
*   `total_amount`

**Payment** (Ensures 3NF)
*   `payment_id` (PK)
*   `order_id` (FK)
*   `transaction_ref`
*   `payment_status`

**OrderItems** (Bridge)
*   `order_id` (FK), `item_id` (FK)
*   `quantity`
