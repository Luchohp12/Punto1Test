import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUniversityDto {
  @ApiProperty({ example: 'Universidad Nacional Digital' })
  @IsString()
  @MinLength(3)
  @MaxLength(120)
  name: string;
}
