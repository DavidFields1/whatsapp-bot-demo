import {
  Controller,
  Post,
  Req,
  Res,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';
import type { Request, Response } from 'express';
import * as twilio from 'twilio';

@Controller('webhook')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async handleMessage(@Req() req: Request, @Res() res: Response) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-assignment
    const message = req.body.Body?.trim().toLowerCase() ?? '';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment
    const from = req.body.From;

    console.log(`📩 Mensaje recibido de ${from}: ${message}`);

    // Procesar mensaje

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const respuesta = await this.whatsappService.processMessage(message, from);

    // Generar respuesta Twilio (formato TwiML)
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(respuesta);

    res.type('text/xml').send(twiml.toString());
  }
}
