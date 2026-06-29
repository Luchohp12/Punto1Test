import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateUniversityDto } from './dto/create-university.dto';
import { University } from './university.entity';
import { UniversitiesService } from './universities.service';

@ApiTags('universities')
@Controller('universities')
export class UniversitiesController {
  constructor(private readonly universitiesService: UniversitiesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear universidad' })
  @ApiCreatedResponse({ type: University })
  create(@Body() dto: CreateUniversityDto) {
    return this.universitiesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar universidades' })
  @ApiOkResponse({ type: [University] })
  findAll() {
    return this.universitiesService.findAll();
  }
}
