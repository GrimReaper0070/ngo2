/*
  # Create NGO Website Tables

  ## Overview
  This migration creates all necessary tables for the Global Hope Initiative NGO website,
  including projects, volunteers, blog posts, testimonials, team members, newsletter subscribers,
  and contact submissions.

  ## Tables Created

  ### 1. projects
  Stores information about NGO projects and programs
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Project name
  - `description` (text) - Full project description
  - `short_description` (text) - Brief summary for cards
  - `image_url` (text) - Main project image
  - `category` (text) - Project category (education, health, water, etc.)
  - `location` (text) - Project location/country
  - `status` (text) - ongoing, completed, planned
  - `people_helped` (integer) - Number of beneficiaries
  - `start_date` (date) - Project start date
  - `end_date` (date, nullable) - Project completion date
  - `goal_amount` (numeric, nullable) - Funding goal
  - `raised_amount` (numeric, default 0) - Amount raised
  - `featured` (boolean, default false) - Show on homepage
  - `created_at` (timestamptz) - Creation timestamp

  ### 2. volunteers
  Stores volunteer registration submissions
  - `id` (uuid, primary key) - Unique identifier
  - `full_name` (text) - Volunteer's name
  - `email` (text) - Contact email
  - `phone` (text, nullable) - Contact phone
  - `country` (text) - Volunteer's country
  - `skills` (text) - Skills and expertise
  - `availability` (text) - Time availability
  - `message` (text, nullable) - Additional message
  - `status` (text, default 'pending') - pending, approved, contacted
  - `created_at` (timestamptz) - Submission timestamp

  ### 3. blog_posts
  Stores blog articles and news updates
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Article title
  - `slug` (text, unique) - URL-friendly slug
  - `content` (text) - Full article content
  - `excerpt` (text) - Brief summary
  - `image_url` (text) - Featured image
  - `author` (text) - Author name
  - `category` (text) - Article category
  - `published` (boolean, default false) - Publication status
  - `published_at` (timestamptz, nullable) - Publication date
  - `created_at` (timestamptz) - Creation timestamp

  ### 4. testimonials
  Stores testimonials from beneficiaries and volunteers
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Person's name
  - `role` (text) - beneficiary, volunteer, partner
  - `content` (text) - Testimonial text
  - `image_url` (text, nullable) - Person's photo
  - `location` (text, nullable) - Person's location
  - `featured` (boolean, default false) - Show on homepage
  - `created_at` (timestamptz) - Creation timestamp

  ### 5. team_members
  Stores information about leadership and team
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Team member name
  - `position` (text) - Job title/role
  - `bio` (text) - Biography
  - `image_url` (text, nullable) - Profile photo
  - `order_index` (integer, default 0) - Display order
  - `created_at` (timestamptz) - Creation timestamp

  ### 6. newsletter_subscribers
  Stores newsletter subscription emails
  - `id` (uuid, primary key) - Unique identifier
  - `email` (text, unique) - Subscriber email
  - `subscribed_at` (timestamptz) - Subscription timestamp
  - `active` (boolean, default true) - Subscription status

  ### 7. contact_submissions
  Stores contact form submissions
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Sender name
  - `email` (text) - Sender email
  - `subject` (text) - Message subject
  - `message` (text) - Message content
  - `status` (text, default 'new') - new, read, replied
  - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - RLS is enabled on all tables
  - Public can read published content (projects, blog posts, testimonials, team)
  - Anyone can insert volunteer applications, contact submissions, and newsletter subscriptions
  - Only authenticated admins can modify data (for future admin panel)
*/

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  short_description text NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  status text NOT NULL DEFAULT 'ongoing',
  people_helped integer DEFAULT 0,
  start_date date NOT NULL,
  end_date date,
  goal_amount numeric(10, 2),
  raised_amount numeric(10, 2) DEFAULT 0,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text NOT NULL,
  skills text NOT NULL,
  availability text NOT NULL,
  message text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  excerpt text NOT NULL,
  image_url text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  content text NOT NULL,
  image_url text,
  location text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  position text NOT NULL,
  bio text NOT NULL,
  image_url text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create newsletter_subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed_at timestamptz DEFAULT now(),
  active boolean DEFAULT true
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Projects policies
CREATE POLICY "Anyone can view published projects"
  ON projects FOR SELECT
  USING (true);

-- Volunteers policies
CREATE POLICY "Anyone can submit volunteer applications"
  ON volunteers FOR INSERT
  WITH CHECK (true);

-- Blog posts policies
CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Testimonials policies
CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  USING (true);

-- Team members policies
CREATE POLICY "Anyone can view team members"
  ON team_members FOR SELECT
  USING (true);

-- Newsletter subscribers policies
CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK (true);

-- Contact submissions policies
CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(featured);