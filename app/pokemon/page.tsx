'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { usePokemonStore } from '@/store/pokemon-store';
import { Download, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function PokemonPage() {
  const { pokemonResponse, isLoading, fetchProgress, fetchPokemons } = usePokemonStore();
  const [limit, setLimit] = useState(200);

  const progressPercentage = fetchProgress.total > 0
    ? Math.round((fetchProgress.current / fetchProgress.total) * 100)
    : 0;

  const handleFetchPokemon = async () => {
    console.log("fetching pokemon with limit ++> ", limit);
    await fetchPokemons(limit);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Pokemon Data Integration</h1>
        <p className="text-muted-foreground">
          Fetch and store Pokemon data from PokeAPI (ID 1-200, weight ≥ 100)
        </p>
      </div>

      {/* Fetch Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Fetch Pokemon Data</CardTitle>
          <CardDescription>
            Fetch Pokemon data from PokeAPI and save to database. Only Pokemon with weight ≥ 100
            will be saved.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => handleFetchPokemon()}
            disabled={isLoading}
            className="w-full sm:w-auto border-gray-300 hover:border-gray-400 hover:bg-gray-100"
            variant="outline"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Fetching Pokemon...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Fetch Pokemon (ID 1-200)
              </>
            )}
          </Button>

          {/* Progress Bar */}
          {isLoading && fetchProgress.total > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Fetching Pokemon...</span>
                <span>
                  {fetchProgress.current} / {fetchProgress.total} ({progressPercentage}%)
                </span>
              </div>
              <Progress value={progressPercentage} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      <CardContent>
        {isLoading ? (
          <></>
        ) : pokemonResponse?.results?.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No Pokemon found in database.</p>
            <p className="text-sm text-muted-foreground">
              Click &quot;Fetch Pokemon&quot; to start importing data.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
              {pokemonResponse?.results?.map((pokemon) => (
                <Card key={pokemon.name} className="overflow-hidden">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg capitalize mb-2">{pokemon.name}</h3>
                    <div className="space-y-1 text-sm">
                      <p>
                        <strong>URL:</strong> {pokemon.url}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </div>
  );
}

