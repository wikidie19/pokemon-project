import { executeInsert, executeQuery } from '@/lib/mysql';
import type { PokemonDetail } from '@/types/pokemon';
import type { RowDataPacket } from 'mysql2';
import fs from 'fs';
import path from 'path';

const IMAGES_DIR = path.join(process.cwd(), 'public', 'pokemon-images');

// Ensure images directory exists
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

async function downloadAndSaveImage(
  imageUrl: string,
  pokemonId: number,
  pokemonName: string
): Promise<string> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      console.error(`Failed to download image for ${pokemonName}: ${response.statusText}`);
      return '';
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileExtension = path.extname(new URL(imageUrl).pathname) || '.png';
    const fileName = `${pokemonId}_${pokemonName}${fileExtension}`;
    const filePath = path.join(IMAGES_DIR, fileName);

    fs.writeFileSync(filePath, buffer);
    return `/pokemon-images/${fileName}`;
  } catch (error) {
    console.error(`Error saving image for ${pokemonName}:`, error);
    return '';
  }
}

async function savePokemonAbilities(
  pokemonId: number,
  abilities: PokemonDetail['abilities']
): Promise<void> {
  for (const ability of abilities) {
    try {
      const abilityUrl = ability.ability.url;
      const abilityIdMatch = abilityUrl.match(/\/(\d+)\/$/);
      if (!abilityIdMatch) continue;

      const abilityId = parseInt(abilityIdMatch[1], 10);

      // Check if ability already exists for this pokemon
      const checkQuery = `
        SELECT id FROM pokemon_abilities 
        WHERE pokemon_id = ? AND ability_id = ? 
        LIMIT 1
      `;
      const existing = await executeQuery<RowDataPacket & { id: number }>(
        checkQuery,
        [pokemonId, abilityId]
      );

      if (existing.length === 0) {
        const insertQuery = `
          INSERT INTO pokemon_abilities (pokemon_id, ability_id)
          VALUES (?, ?)
        `;
        await executeInsert(insertQuery, [pokemonId, abilityId]);
      }
    } catch (error) {
      console.error(`Error saving ability ${ability.ability.name} for Pokemon:`, error);
    }
  }
}

export async function checkPokemonExists(name: string): Promise<number | null> {
  try {
    const query = 'SELECT id FROM pokemons WHERE Name = ? LIMIT 1';
    const existingPokemons = await executeQuery<RowDataPacket & { id: number }>(query, [name]);

    if (existingPokemons.length > 0) {
      return existingPokemons[0].id;
    }
    return null;
  } catch (error) {
    console.error(`Error checking Pokemon existence:`, error);
    return null;
  }
}

export async function savePokemonToDatabase(
  pokemon: PokemonDetail
): Promise<{ success: boolean; pokemonId?: number; message: string }> {
  try {
    const existingId = await checkPokemonExists(pokemon.name);
    if (existingId) {
      return {
        success: false,
        pokemonId: existingId,
        message: `Pokemon ${pokemon.name} already exists in database`,
      };
    }

    let imagePath = '';
    if (pokemon.sprites) {
      const imageUrl =
        pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;

      if (imageUrl) {
        imagePath = await downloadAndSaveImage(imageUrl, pokemon.id, pokemon.name);
      }
    }

    // Save Pokemon to database using MySQL connection
    const query = `
      INSERT INTO pokemons (Name, base_experience, weight, image_path)
      VALUES (?, ?, ?, ?)
    `;
    const pokemonId = await executeInsert(query, [
      pokemon.name,
      pokemon.base_experience,
      pokemon.weight,
      imagePath,
    ]);

    if (!pokemonId) {
      return {
        success: false,
        message: 'Failed to save Pokemon to database',
      };
    }

    if (pokemon.abilities && pokemon.abilities.length > 0) {
      await savePokemonAbilities(pokemonId, pokemon.abilities);
    }

    return {
      success: true,
      pokemonId,
      message: `Pokemon ${pokemon.name} saved successfully`,
    };
  } catch (error) {
    console.error('Error saving Pokemon:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to save Pokemon',
    };
  }
}

