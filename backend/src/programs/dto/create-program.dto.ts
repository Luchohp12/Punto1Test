import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsString, IsUUID, MaxLength, Min, MinLength } from 'class-validator';

export class CreateProgramDto {
  @ApiProperty({ example: 'Ingeniería de Software' })
  @IsString()
  @MinLength(3)
  @MaxLength(140)
  name: string;

  @ApiProperty({ example: 'b3a9f2d5-2e6c-4fd4-94f4-8a244c5f4b5a' })
  @IsUUID()
  universityId: string;

  @ApiProperty({ example: 48 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  durationMonths: number;

  @ApiProperty({ example: 9200000 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  cost: number;
}
