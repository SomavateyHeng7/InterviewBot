import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { QuestionsService } from './questions.service';

@ApiTags('questions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('questions')
export class QuestionsController {
  constructor(private questions: QuestionsService) {}

  @Get()
  list(
    @Query('category') category?: string,
    @Query('industry') industry?: string,
    @Query('role') role?: string,
    @Query('after') after?: string,
    @Query('limit') limit = 20,
  ) {
    return this.questions.list(
      { category, industry, role },
      { after, limit: Number(limit) },
    );
  }
}
