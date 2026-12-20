import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { JwtCookieGuard } from '../auth/jwt-cookie/jwt-cookie.guard.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';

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
}
