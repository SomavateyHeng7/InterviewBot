import {
  Controller, Get, Post, Body, Param, Query,
  UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '@prisma/client';
import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { SubmitAnswerDto } from './dto/submit-answer.dto';

@ApiTags('sessions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('sessions')
export class SessionsController {
  constructor(private sessions: SessionsService) {}

  // POST /sessions — start a new session
  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateSessionDto) {
    return this.sessions.create(user, dto);
  }

  // GET /sessions — list user sessions (paginated)
  @Get()
  list(@CurrentUser() user: User, @Query('after') after?: string, @Query('limit') limit = 20) {
    return this.sessions.list(user.id, { after, limit: Number(limit) });
  }

  // GET /sessions/:id — get session details
  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.sessions.findOne(user.id, id);
  }

  // POST /sessions/:id/answers — submit answer, receive feedback
  @Post(':id/answers')
  submitAnswer(
    @CurrentUser() user: User,
    @Param('id') id: string,
    @Body() dto: SubmitAnswerDto,
  ) {
    return this.sessions.submitAnswer(user, id, dto.answer);
  }

  // POST /sessions/:id/complete — finalize and trigger summary generation
  @Post(':id/complete')
  @HttpCode(HttpStatus.ACCEPTED)
  complete(@CurrentUser() user: User, @Param('id') id: string) {
    return this.sessions.complete(user.id, id);
  }

  // GET /sessions/:id/summary — retrieve session summary
  @Get(':id/summary')
  getSummary(@CurrentUser() user: User, @Param('id') id: string) {
    return this.sessions.getSummary(user.id, id);
  }
}
