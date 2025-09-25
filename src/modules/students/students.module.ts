import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { PrismaService } from "../prisma";

@Module({
  controllers: [StudentsController],
  providers: [StudentsService, PrismaService],

})
export class StudentsModule {}
