import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('hotels')
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  name: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @Column({
    length: 100,
  })
  city: string;

  @Column({
    length: 255,
  })
  address: string;

  @Column('decimal', {
    precision: 10,
    scale: 6,
  })
  latitude: number;

  @Column('decimal', {
    precision: 10,
    scale: 6,
  })
  longitude: number;

  @Column({
    type: 'decimal',
    precision: 2,
    scale: 1,
    default: 0,
  })
  rating: number;

  @CreateDateColumn({
    type: 'timestamptz',
  })
  created_at: Date;
}
