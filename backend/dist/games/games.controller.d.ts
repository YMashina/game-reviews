import { GamesService } from './games.service.js';
export declare class GamesController {
    private readonly gamesService;
    constructor(gamesService: GamesService);
    getGames(): {
        id: number;
        title: string;
    }[];
}
