import { IsString, IsOptional } from 'class-validator';

export class TwilioWebhookDto {
  @IsString()
  Body: string; // El texto del mensaje

  @IsString()
  From: string; // El número del usuario (ej: whatsapp:+521...)

  // Payloads para mensajes interactivos (son opcionales)
  @IsString()
  @IsOptional()
  ButtonPayload?: string;

  @IsString()
  @IsOptional()
  ListPayload?: string;

  // Puedes añadir más campos que necesites de Twilio
  // como MessageSid, To, etc.
}
