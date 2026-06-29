<<<<<<< HEAD
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUniversityDto } from './dto/create-university.dto';
import { UpdateUniversityDto } from './dto/update-university.dto';
=======
import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateUniversityDto } from './dto/create-university.dto';
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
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
<<<<<<< HEAD

  @Get(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Consultar universidad por id' })
  @ApiOkResponse({ type: University })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.universitiesService.findOne(id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Actualizar universidad' })
  @ApiOkResponse({ type: University })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateUniversityDto) {
    return this.universitiesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Eliminar universidad' })
  @ApiNoContentResponse({ description: 'Universidad eliminada' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.universitiesService.remove(id);
  }
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
}
