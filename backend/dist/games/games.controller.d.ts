import { GamesService } from './games.service.js';
export declare class GamesController {
    private readonly gamesService;
    constructor(gamesService: GamesService);
    searchGames(query: string): Promise<import("./games.types.js").GameDetails[]>;
    getGameById(apiId: number): Promise<import("./games.types.js").GameDetails>;
}
