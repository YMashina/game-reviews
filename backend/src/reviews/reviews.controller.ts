import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtCookieGuard } from '../auth/jwt-cookie/jwt-cookie.guard.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}
  @Post()
  @UseGuards(JwtCookieGuard)
  async createReview(
    @Body() dto: CreateReviewDto,
    @Req() req: Request & { user: { id: number } },
  ) {
    return await this.reviewsService.createReview(req.user.id, dto);
  }
  @Patch(':id')
  @UseGuards(JwtCookieGuard)
  async updateReview(
    @Param('id', ParseIntPipe) reviewId: number,
    @Body()
    dto: UpdateReviewDto,
    @Req() req: Request & { user: { id: number } },
  ) {
    return await this.reviewsService.updateReview(reviewId, req.user.id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtCookieGuard)
  async deleteReview(
    @Param('id', ParseIntPipe) reviewId: number,
    @Req() req: Request & { user: { id: number } },
  ) {
    return await this.reviewsService.deleteReview(reviewId, req.user.id);
  }
}
