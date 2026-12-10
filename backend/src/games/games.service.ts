import { Injectable } from '@nestjs/common';

@Injectable()
export class GamesService {
  getGames() {
    return [
      { id: 1, title: 'Baldur’s Gate 3' },
      { id: 2, title: 'Final Fantasy XIV' },
    ];
  }
}
