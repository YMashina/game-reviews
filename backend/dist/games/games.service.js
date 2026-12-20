var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException, ServiceUnavailableException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
let GamesService = class GamesService {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    async searchGames(query) {
        const apiKey = this.configService.getOrThrow('RAWG_API_KEY');
        const url = new URL('https://api.rawg.io/api/games');
        url.searchParams.set('key', apiKey);
        url.searchParams.set('search', query);
        url.searchParams.set('page_size', '10');
        const response = await fetch(url);
        if (!response.ok) {
            throw new ServiceUnavailableException('RAWG unavailable');
        }
        const data = await response.json();
        return data.results.map(({ id, name, released, slug, background_image, description_raw }) => ({
            apiId: id,
            title: name,
            coverUrl: background_image,
            released,
            slug,
            description: description_raw || null,
        }));
    }
    async getGameById(apiId) {
        const apiKey = this.configService.getOrThrow('RAWG_API_KEY');
        const url = new URL(`https://api.rawg.io/api/games/${apiId}`);
        url.searchParams.set('key', apiKey);
        const response = await fetch(url);
        if (response.status === 404) {
            throw new NotFoundException('RAWG: game not found');
        }
        if (!response.ok) {
            throw new ServiceUnavailableException('RAWG unavailable');
        }
        const { id, name, slug, released, background_image, description_raw } = await response.json();
        return {
            apiId: id,
            title: name,
            coverUrl: background_image,
            released,
            slug,
            description: description_raw || null,
        };
    }
    ;
};
GamesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], GamesService);
export { GamesService };
//# sourceMappingURL=games.service.js.map