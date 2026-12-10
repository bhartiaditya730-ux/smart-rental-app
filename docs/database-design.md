# Database Design (Proposed)

> **Important Note**: No live Supabase database tables are currently provisioned or queried by the application. The schema below is a **proposed design** for future Supabase PostgreSQL integration.

## Proposed Entities

1. **`users`**: Stores registered user profiles (`id`, `email`, `full_name`, `phone`, `role`, timestamps).
2. **`properties`**: Stores rentable listings/items (`id`, `owner_id`, `title`, `description`, `category`, `daily_rate`, `security_deposit`, `location`, `is_available`, `created_at`).
3. **`property_images`**: Stores media gallery URLs per listing (`id`, `property_id`, `image_url`, `is_primary`, `display_order`).
4. **`rental_applications`**: Tracks rental requests submitted by users (`id`, `property_id`, `applicant_id`, `status`, `requested_start_date`, `requested_end_date`, `notes`, `created_at`).
5. **`bookings`**: Tracks confirmed rentals, dates, totals, and security deposits (`id`, `property_id`, `renter_id`, `application_id`, `status`, `start_date`, `end_date`, `total_amount`, `deposit_amount`, `created_at`).

## ER Diagram

See [database-er-diagram.mmd](./diagrams/database-er-diagram.mmd).
