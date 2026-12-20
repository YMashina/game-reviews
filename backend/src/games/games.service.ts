import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GameDetails, RawgGame, RawgSearchResponse } from './games.types.js';

@Injectable()
export class GamesService {
  constructor(private readonly configService: ConfigService) {}
  async searchGames(query: string) : Promise<GameDetails[]> {
    const apiKey = this.configService.getOrThrow<string>('RAWG_API_KEY');
    const url = new URL('https://api.rawg.io/api/games');

    url.searchParams.set('key', apiKey);
    url.searchParams.set('search', query);
    url.searchParams.set('page_size', '10');
    const response = await fetch(url);
    if (!response.ok) {
      throw new ServiceUnavailableException('RAWG unavailable');
    }
    const data: RawgSearchResponse = await response.json();
    return data.results.map(
      ({ id, name, released, slug, background_image, description_raw }) => ({
        apiId: id,
        title: name,
        coverUrl: background_image,
        released,
        slug,
        description: description_raw || null,
      }),
    );
  }
  async getGameById(apiId: number): Promise<GameDetails> {
    const apiKey = this.configService.getOrThrow<string>('RAWG_API_KEY');
    const url = new URL(`https://api.rawg.io/api/games/${apiId}`);
    url.searchParams.set('key', apiKey);
    const response = await fetch(url);
    if (response.status === 404) {
      throw new NotFoundException('RAWG: game not found');
    }
    if (!response.ok) {
      throw new ServiceUnavailableException('RAWG unavailable');
    }
    const { id, name, slug, released, background_image, description_raw }: RawgGame = await response.json();
    return {
      apiId: id,
      title: name,
      coverUrl: background_image,
      released,
      slug,
      description: description_raw || null,
    };
  };
}
