// src/twilio/service/twilio.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';
import { TwilioWebhookDto } from '../dto/twilio-webhook.dto';

@Injectable()
export class TwilioService {
  private readonly logger = new Logger(TwilioService.name);
  private readonly twilioClient: Twilio;
  private readonly twilioNumber: string;

  constructor(private readonly configService: ConfigService) {
    const accountSid = this.configService.get<string>('TWILIO_ACCOUNT_SID');
    const authToken = this.configService.get<string>('TWILIO_AUTH_TOKEN');
    this.twilioNumber =
      this.configService.get<string>('TWILIO_WHATSAPP_NUMBER') || '';

    this.twilioClient = new Twilio(accountSid, authToken);
  }

  async handleIncomingMessage(dto: TwilioWebhookDto) {
    const { From, Body, ButtonPayload, ListPayload } = dto;
    const payload = ButtonPayload || ListPayload;

    this.logger.log(`Mensaje de ${From}: "${Body}", Payload: "${payload}"`);

    if (payload) {
      await this.handlePayload(payload, From);
    } else {
      await this.handleTextMessage(Body, From);
    }
  }

  private async handleTextMessage(message: string, to: string) {
    const command = message.toLowerCase().trim();
    switch (command) {
      case 'menu':
        await this.sendMainMenu(to);
        break;
      case 'hola':
        await this.sendTextMessage(
          to,
          "¡Hola! Escribe 'menu' para ver lo que puedo hacer por ti.",
        );
        break;
      default:
        await this.sendTextMessage(
          to,
          "No entendí. Escribe 'menu' para ver las opciones.",
        );
        break;
    }
  }

  private async handlePayload(payload: string, to: string) {
    switch (payload) {
      case 'ver_saldo':
        await this.sendTextMessage(to, `Tu saldo actual es de $${213} USD.`);
        break;

      case 'hablar_agente':
        await this.sendAgentConfirmation(to);
        break;

      case 'confirmar_agente':
        await this.sendTextMessage(
          to,
          'Ok, te estamos transfiriendo con un agente. Por favor, espera.',
        );
        break;

      case 'cancelar_agente':
        await this.sendTextMessage(
          to,
          "Operación cancelada. Escribe 'menu' para volver a empezar.",
        );
        break;

      default:
        await this.sendTextMessage(to, 'Opción no reconocida.');
        break;
    }
  }

  // --- Funciones para enviar mensajes ---

  private async sendTextMessage(to: string, body: string) {
    return this.twilioClient.messages.create({
      from: this.twilioNumber,
      to,
      body,
    });
  }

  private async sendMainMenu(to: string) {
    const sections = [
      {
        title: 'Operaciones de Cuenta',
        rows: [
          { id: 'ver_saldo', title: 'Consultar mi saldo' },
          { id: 'ultimos_movimientos', title: 'Últimos movimientos' },
        ],
      },
      {
        title: 'Ayuda y Soporte',
        rows: [{ id: 'hablar_agente', title: 'Hablar con un agente' }],
      },
    ];

    return this.twilioClient.messages.create({
      from: this.twilioNumber,
      to,
      contentSid: 'HXaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', // Replace with your Content SID
      contentVariables: JSON.stringify({
        body: 'Hola, por favor elige una de las siguientes opciones:',
      }),
      // @ts-expect-error asdasd
      sections,
    });
  }

  private async sendAgentConfirmation(to: string) {
    const buttons = [
      { id: 'confirmar_agente', displayText: 'Sí, transferir' },
      { id: 'cancelar_agente', displayText: 'No, cancelar' },
    ];
    return this.twilioClient.messages.create({
      from: this.twilioNumber,
      to,
      body: '¿Estás seguro de que quieres hablar con un agente?',
      // @ts-expect-error asdasd
      buttons,
    });
  }
}
