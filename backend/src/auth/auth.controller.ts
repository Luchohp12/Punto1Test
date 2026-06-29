import { Body, Controller, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Autenticación JWT' })
  @ApiOkResponse({ description: 'Retorna accessToken JWT' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
