import {
  IsInt,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  @Min(1)
  apiId: number;

  @IsNumber()
  @Min(1)
  @Max(10)
  rating: number;

  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  text: string
}
