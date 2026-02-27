import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HotelsModule } from './hotels/hotels.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'dpg-d6gosnd6ubrc73dnjn3g-a',
      port: 5432,
      username: 'hotel_api_xpek_user',
      password: 'pq2WsjqFNmWs3NOrbioChjfcUGlfeVYz',
      database: 'hotel_api_xpek',
      autoLoadEntities: true,
      synchronize: true,
    }),
    HotelsModule,
  ],
})
export class AppModule {}
