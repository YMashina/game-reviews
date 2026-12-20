import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { GamesService } from './games.service.js';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('search')
  searchGames(@Query('query') query: string) {
    return this.gamesService.searchGames(query);
  }
  @Get(':apiId')
  getGameById(@Param('apiId', ParseIntPipe) apiId: number) {
    return this.gamesService.getGameById(apiId);
  }
}
