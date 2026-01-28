import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CharactersModule } from './characters/characters.module';
import { ItemsModule } from './items/items.module';

@Module({
  imports: [CharactersModule, PrismaModule, CharactersModule, ItemsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
