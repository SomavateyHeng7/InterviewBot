import { IsEnum, IsOptional, IsString } from 'class-validator';
import { SessionType } from '@prisma/client';

export class CreateSessionDto {
  @IsEnum(SessionType)
  sessionType!: SessionType;

  @IsOptional()
  @IsString()
  targetRole?: string;

  @IsOptional()
  @IsString()
  industry?: string;
}
