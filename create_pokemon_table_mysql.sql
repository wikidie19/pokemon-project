-- MySQL Query untuk membuat tabel pokemons
CREATE TABLE IF NOT EXISTS pokemons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(255) NOT NULL UNIQUE,
  base_experience INT,
  weight INT,
  image_path VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- MySQL Query untuk membuat tabel pokemon_abilities (junction table)
CREATE TABLE IF NOT EXISTS pokemon_abilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pokemon_id INT NOT NULL,
  ability_id INT NOT NULL,
  FOREIGN KEY (pokemon_id) REFERENCES pokemons(id) ON DELETE CASCADE,
  UNIQUE KEY unique_pokemon_ability (pokemon_id, ability_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create indexes for better performance
CREATE INDEX idx_pokemon_abilities_pokemon_id ON pokemon_abilities(pokemon_id);
CREATE INDEX idx_pokemon_abilities_ability_id ON pokemon_abilities(ability_id);
CREATE INDEX idx_pokemons_weight ON pokemons(weight);

