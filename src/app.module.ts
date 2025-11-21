import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WhatsappModule } from './whatsapp/whatsapp.module';
import { TwilioModule } from './twilio/twilio.module';

@Module({
  imports: [
    WhatsappModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TwilioModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
