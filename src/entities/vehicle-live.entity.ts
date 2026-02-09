import { Entity, PrimaryColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity()
export class VehicleLive {
  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  lastKwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @UpdateDateColumn()
  updatedAt: Date;
}
