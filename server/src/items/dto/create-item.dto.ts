import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateItemDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  rarity?: string; // "Comum", "Lendário"

  @IsNumber()
  @IsOptional()
  weight?: number;
}