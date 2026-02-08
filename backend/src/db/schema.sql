-- Create models table
CREATE TABLE IF NOT EXISTS models (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  faction VARCHAR(100),
  type VARCHAR(100),
  points_value INTEGER,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create inventory table
CREATE TABLE IF NOT EXISTS inventory (
  id UUID PRIMARY KEY,
  model_id UUID NOT NULL REFERENCES models(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  painted INTEGER DEFAULT 0 CHECK (painted >= 0 AND painted <= quantity),
  assembled INTEGER DEFAULT 0 CHECK (assembled >= 0 AND assembled <= quantity),
  primed INTEGER DEFAULT 0 CHECK (primed >= 0 AND primed <= assembled),
  notes TEXT,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_inventory_model_id ON inventory(model_id);
CREATE INDEX IF NOT EXISTS idx_models_faction ON models(faction);
CREATE INDEX IF NOT EXISTS idx_models_type ON models(type);

-- Insert some sample Warhammer 40k models
INSERT INTO models (id, name, faction, type, points_value, description) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'Space Marine Tactical Squad', 'Space Marines', 'Infantry', 100, 'The backbone of a Space Marine Battle Company'),
  ('550e8400-e29b-41d4-a716-446655440001', 'Chaos Terminator Squad', 'Chaos Space Marines', 'Terminator', 180, 'Heavily armored Chaos warriors'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Ork Boyz Squad', 'Orks', 'Infantry', 75, 'Numerous and brutal foot soldiers'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Eldar Guardian Squad', 'Astra Militarum', 'Infantry', 65, 'Swift and deadly troops'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Necron Warriors', 'Necrons', 'Infantry', 80, 'Self-repairing undead robots')
ON CONFLICT DO NOTHING;
