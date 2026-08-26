import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from '@showroomprive/observability';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    HealthModule.register({
      ready:[],
      startup:[],
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
