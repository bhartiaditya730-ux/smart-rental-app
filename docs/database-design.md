# Database Design

> **Status**: The SQL schema and Row Level Security (RLS) policies are implemented in [`supabase/migrations/0001_initial_schema.sql`](../supabase/migrations/0001_initial_schema.sql) and ready to be applied to your Supabase PostgreSQL project. They are not yet applied to a live Supabase instance until project credentials are configured.

## Tables

1. **`profiles`**: User profiles linked 1:1 to `auth.users` via `handle_new_user()` trigger.
2. **`properties`**: Rentable listings (`id`, `owner_id`, `title`, `description`, `category`, `shop_name`, `location`, `daily_rate`, `security_deposit`, `specifications`, `is_available`).
3. **`property_images`**: Media gallery URLs per listing (`id`, `property_id`, `image_url`, `is_primary`, `display_order`).
4. **`rental_applications`**: Rental requests (`id`, `property_id`, `applicant_id`, `status`, `requested_start_date`, `requested_end_date`, `notes`).
5. **`bookings`**: Confirmed rentals (`id`, `property_id`, `renter_id`, `application_id`, `order_number`, `item_title`, `status`, `start_date`, `end_date`, `total_amount`, `deposit_amount`).
6. **`services`**: Verified service provider listings.
7. **`notifications`**: Per-user notifications.

## Row Level Security (RLS)

All tables have `ENABLE ROW LEVEL SECURITY`:
- Users can only view/update their own `profiles`, `bookings`, `notifications`, and `rental_applications`.
- Available `properties` and `services` are publicly readable; property mutations are restricted to `auth.uid() = owner_id`.

## ER Diagram

See [database-er-diagram.mmd](./diagrams/database-er-diagram.mmd).
