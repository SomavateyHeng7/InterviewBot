import { Module } from '@nestjs/common';
import { SessionsController } from './sessions.controller';
import { SessionsService } from './sessions.service';
import { LlmModule } from '../llm/llm.module';
import { QuestionsModule } from '../questions/questions.module';

@Module({
  imports: [LlmModule, QuestionsModule],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionsModule {}
