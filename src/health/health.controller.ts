import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check(): { status: string; message: string } {
    return {
      status: 'OK',
      message: 'Hotel API is running 🚀',
    };
  }
}
