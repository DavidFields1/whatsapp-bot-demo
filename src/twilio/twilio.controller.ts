// src/twilio/controller/twilio.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { TwilioService } from './twilio.service';
import { TwilioWebhookDto } from '../dto/twilio-webhook.dto';

@Controller('twilio')
export class TwilioController {
  constructor(private readonly twilioService: TwilioService) {}

  @Post('whatsapp')
  @HttpCode(HttpStatus.OK) // Respondemos 200 OK para confirmar recepción
  async handleWebhook(@Body() twilioWebhookDto: TwilioWebhookDto) {
    console.log('Webhook recibido /twilio/whatsapp');
    // NestJS maneja `x-www-form-urlencoded` por defecto y lo valida contra el DTO
    await this.twilioService.handleIncomingMessage(twilioWebhookDto);
    // No devolvemos nada en el body porque enviamos los mensajes
    // con el cliente REST, no con TwiML en esta respuesta.
  }
}
