import { BadRequestException } from '@nestjs/common';
import type { ReviewsFilters } from '../../../../shared/types/reviews.types.d.ts';

const decodeCursorInfo = (filters: ReviewsFilters) => {
  let cursorData: { createdAt: Date; id: number } | undefined;

  if (filters.cursor !== undefined) {
    if (typeof filters.cursor !== 'string' || filters.cursor.length > 256) {
      throw new BadRequestException('Invalid cursor');
    }
    try {
      const decoded = JSON.parse(
        Buffer.from(filters.cursor, 'base64url').toString('utf8'),
      );

      const createdAt = new Date(decoded.createdAt);

      if (
        typeof decoded.createdAt !== 'string' ||
        Number.isNaN(createdAt.getTime()) ||
        !Number.isInteger(decoded.id) ||
        decoded.id <= 0
      ) {
        throw new Error();
      }

      cursorData = { createdAt, id: decoded.id };
    } catch {
      throw new BadRequestException('Invalid cursor');
    }
  }
  return cursorData;
};

export default decodeCursorInfo;