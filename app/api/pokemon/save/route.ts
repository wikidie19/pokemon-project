import { savePokemonToDatabase } from '@/service/pokemon-service';
import type { PokemonDetail } from '@/types/pokemon';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body: PokemonDetail = await request.json();

    if (body.weight >= 100) {
      const result = await savePokemonToDatabase(body);

      if (result.success) {
        return NextResponse.json(
          {
            success: true,
            message: result.message,
            pokemonId: result.pokemonId,
          },
          { status: 200 }
        );
      } else {
        return NextResponse.json(
          {
            success: false,
            message: result.message,
            pokemonId: result.pokemonId,
          },
          { status: result.pokemonId ? 200 : 500 }
        );
      }
    } else {
      return NextResponse.json(
        {
          success: false,
          message: 'Pokemon weight is less than 100',
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error saving Pokemon:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to save Pokemon',
      },
      { status: 500 }
    );
  }
}
