-- Create waitlist table for storing beta signup emails
CREATE TABLE IF NOT EXISTS waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  passcode TEXT UNIQUE,
  company TEXT,
  role TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS waitlist_email_idx ON waitlist(email);

-- Create index on passcode for login lookups
CREATE INDEX IF NOT EXISTS waitlist_passcode_idx ON waitlist(passcode);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS waitlist_status_idx ON waitlist(status);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow insert from anonymous users (for waitlist signup)
CREATE POLICY "Allow anonymous insert" ON waitlist
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow select for authenticated users
CREATE POLICY "Allow select for authenticated" ON waitlist
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_waitlist_updated_at
  BEFORE UPDATE ON waitlist
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();