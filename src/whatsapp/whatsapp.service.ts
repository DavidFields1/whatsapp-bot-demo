import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WhatsappService {
  async processMessage(message: string, from: string): Promise<string> {
    if (message.includes('hola')) {
      return '👋 ¡Hola! Soy tu asistente de facturación. Escribe "factura" para iniciar.';
    }

    if (message.includes('factura')) {
      try {
        const resp = await axios.post('https://tu-backend.com/api/facturas', {
          mensaje: message,
          usuario: from,
        });
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        return `✅ Factura creada: ${resp.data.id}`;
      } catch (err) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        console.error('Error backend:', err.message);
        return '⚠️ No pude generar tu factura. Inténtalo más tarde.';
      }
    }

    return '🤖 No te entendí. Escribe "factura" para crear o consultar facturas.';
  }
}
