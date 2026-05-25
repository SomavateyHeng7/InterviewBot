import { Controller, Post, Body, UseGuards, Req, Get } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { LinkedInAuthGuard } from './guards/linkedin-auth.guard';
import { User } from '@prisma/client';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  // Send the refresh token as Bearer in Authorization header
  @Post('refresh')
  @UseGuards(RefreshTokenGuard)
  @ApiBearerAuth()
  refresh(@CurrentUser() user: User) {
    return this.auth.refreshTokens(user.id);
  }

  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleLogin() {}

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  googleCallback(@Req() req: any) {
    return this.auth.issueTokens(req.user.id, req.user.email);
  }

  @Get('linkedin')
  @UseGuards(LinkedInAuthGuard)
  linkedInLogin() {}

  @Get('linkedin/callback')
  @UseGuards(LinkedInAuthGuard)
  linkedInCallback(@Req() req: any) {
    return this.auth.issueTokens(req.user.id, req.user.email);
  }
}
