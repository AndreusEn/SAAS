import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { HttpModule } from '@nestjs/axios'; // 👈 Importar

@Module({
  imports: [HttpModule], // 👈 Añadir
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}