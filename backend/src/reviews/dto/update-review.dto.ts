import {
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class UpdateReviewDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  rating: number;
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  text: string;
}
