# Supabase Setup SQL

Run these SQL queries in your Supabase SQL Editor to set up the database and storage.

## 1. Create the gallery_photos table

```sql
-- Enable UUID extension for generating IDs
create extension if not exists "uuid-ossp";

-- Create photos table
create table gallery_photos (
  id uuid primary key default uuid_generate_v4(),
  image_url text not null,
  author_name text not null,
  location text,
  caption text not null,
  created_at timestamp with time zone default now()
);

-- Enable row level security
alter table gallery_photos enable row level security;

-- RLS Policies
create policy "Allow select for all authenticated users"
  on gallery_photos
  for select
  using (auth.role() = 'authenticated');

create policy "Allow insert for authenticated users"
  on gallery_photos
  for insert
  with check (auth.role() = 'authenticated');
```

## 2. Create Storage Bucket

Go to **Storage** in your Supabase dashboard and create a bucket:

- **Bucket name:** `gallery-images`
- **Public:** ✓ (enable public access)
- **Allowed file types:** `jpg`, `jpeg`, `png`, `webp`, `gif`
- **File size limit:** 10 MB

Or run this SQL:

```sql
-- Create storage bucket (requires storage extension)
insert into storage.buckets (id, name, public)
values ('gallery-images', 'gallery-images', true);

-- Set up storage policies
-- Allow read for all authenticated users
create policy "Read public bucket files"
  on storage.objects
  for select
  using (bucket_id = 'gallery-images');

-- Allow authenticated users to upload
create policy "Insert authenticated uploads"
  on storage.objects
  for insert
  with check (
    bucket_id = 'gallery-images'
    and auth.role() = 'authenticated'
    and (select public) from storage.buckets where id = bucket_id
  );
```

## 3. Create an admin user (optional)

For testing uploads locally:

```sql
-- Create a test user (replace with your actual email)
insert into auth.users (email, email_confirmed_at, raw_user_meta_data)
values ('test@example.com', now(), '{"role": "user"}')
returning id, email;

-- Get the user ID from the result, then:
update auth.users set hashed_password = '$2b$10$KIXxu0tH7vOZzVQJ9YvO.eJ7Q9Z8Y3N5rG6T3mH4sP8lK2vB9wF1a'
where email = 'test@example.com';
```

## 4. Environment Variables

Add these to your `.env` file:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from your Supabase dashboard:
- **URL:** Settings > General > Project URL
- **Anon Key:** Settings > General > API > anon public

## 5. Verify Setup

After deploying, test with:

```sql
-- Insert a test photo record
insert into gallery_photos (image_url, author_name, caption, location)
values ('https://example.com/test.jpg', 'Test User', 'Test caption', 'Test Location');

-- Verify it was inserted
select * from gallery_photos;
```

## 6. Supabase Auth Configuration

In your Supabase dashboard:

1. **Authentication > Settings > URL Configuration:**
   - Site URL: `http://localhost:5173` (local) or your domain
   - Redirect URL: `http://localhost:5173`

2. **Authentication > Settings > Email:**
   - Enable "Confirm email" if needed for production