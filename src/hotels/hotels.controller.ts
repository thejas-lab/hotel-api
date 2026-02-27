import { Controller, Get, Post, Body } from '@nestjs/common';
import { HotelsService } from './hotels.service';
import { Hotel } from './entities/hotel.entity';

@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Get()
  findAll(): Promise<Hotel[]> {
    return this.hotelsService.findAll();
  }

  @Post()
  create(@Body() hotel: Partial<Hotel>): Promise<Hotel> {
    return this.hotelsService.create(hotel);
  }
}
