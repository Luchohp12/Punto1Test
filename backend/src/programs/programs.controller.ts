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
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
=======
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateProgramDto } from './dto/create-program.dto';
<<<<<<< HEAD
import { UpdateProgramDto } from './dto/update-program.dto';
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
import { Program } from './program.entity';
import { ProgramsService } from './programs.service';

@ApiTags('programs')
@Controller('programs')
export class ProgramsController {
  constructor(private readonly programsService: ProgramsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar programas' })
  @ApiOkResponse({ type: [Program] })
  findAll() {
    return this.programsService.findAll();
  }

<<<<<<< HEAD
  @Get(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Consultar programa por id' })
  @ApiOkResponse({ type: Program })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.programsService.findOne(id);
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Crear programa. Requiere JWT' })
  @ApiCreatedResponse({ type: Program })
  create(@Body() dto: CreateProgramDto) {
    return this.programsService.create(dto);
  }
<<<<<<< HEAD

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Actualizar programa. Requiere JWT' })
  @ApiOkResponse({ type: Program })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProgramDto) {
    return this.programsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOperation({ summary: 'Eliminar programa. Requiere JWT' })
  @ApiNoContentResponse({ description: 'Programa eliminado' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.programsService.remove(id);
  }
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
}
