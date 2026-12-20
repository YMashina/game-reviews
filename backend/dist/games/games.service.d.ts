import { ConfigService } from '@nestjs/config';
import { GameDetails } from './games.types.js';
export declare class GamesService {
    private readonly configService;
    constructor(configService: ConfigService);
    searchGames(query: string): Promise<GameDetails[]>;
    getGameById(apiId: number): Promise<GameDetails>;
}
