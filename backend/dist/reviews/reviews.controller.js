var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards, } from '@nestjs/common';
import { JwtCookieGuard } from '../auth/jwt-cookie/jwt-cookie.guard.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
let ReviewsController = class ReviewsController {
    reviewsService;
    constructor(reviewsService) {
        this.reviewsService = reviewsService;
    }
    async createReview(dto, req) {
        return await this.reviewsService.createReview(req.user.id, dto);
    }
    async updateReview(reviewId, dto, req) {
        return await this.reviewsService.updateReview(reviewId, req.user.id, dto);
    }
    async deleteReview(reviewId, req) {
        return await this.reviewsService.deleteReview(reviewId, req.user.id);
    }
    getReviews(authorId, apiId, limit, cursor) {
        return this.reviewsService.getReviews({ authorId, apiId, limit, cursor });
    }
};
__decorate([
    Post(),
    UseGuards(JwtCookieGuard),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateReviewDto, Object]),
    __metadata("design:returntype", Promise)
], ReviewsController.prototype, "createReview", null);
__decorate([
    Patch(':id'),
    UseGuards(JwtCookieGuard),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateReviewDto, Object]),
    __metadata("design:returntype", Promise)
], ReviewsController.prototype, "updateReview", null);
__decorate([
    Delete(':id'),
    UseGuards(JwtCookieGuard),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ReviewsController.prototype, "deleteReview", null);
__decorate([
    Get(),
    __param(0, Query('authorId', new ParseIntPipe({ optional: true }))),
    __param(1, Query('apiId', new ParseIntPipe({ optional: true }))),
    __param(2, Query('limit', new ParseIntPipe({ optional: true }))),
    __param(3, Query('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number, String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "getReviews", null);
ReviewsController = __decorate([
    Controller('reviews'),
    __metadata("design:paramtypes", [ReviewsService])
], ReviewsController);
export { ReviewsController };
//# sourceMappingURL=reviews.controller.js.map