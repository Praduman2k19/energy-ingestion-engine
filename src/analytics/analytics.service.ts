import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterHistory } from '../entities/meter-history.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleHistory)
    private readonly vehicleRepo: Repository<VehicleHistory>,

    @InjectRepository(MeterHistory)
    private readonly meterRepo: Repository<MeterHistory>,
  ) {}

  async getPerformance(vehicleId: string) {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const dc = await this.vehicleRepo
      .createQueryBuilder('v')
      .select('SUM(v.kwhDeliveredDc)', 'dc')
      .addSelect('AVG(v.batteryTemp)', 'avgTemp')
      .where('v.vehicleId = :vehicleId', { vehicleId })
      .andWhere('v.timestamp > :since', { since })
      .getRawOne<{ dc: string | null; avgTemp: string | null }>();

    const ac = await this.meterRepo
      .createQueryBuilder('m')
      .select('SUM(m.kwhConsumedAc)', 'ac')
      .where('m.timestamp > :since', { since })
      .getRawOne<{ ac: string | null }>();

    const acVal = Number(ac?.ac || 0);
    const dcVal = Number(dc?.dc || 0);

    return {
      acConsumed: acVal,
      dcDelivered: dcVal,
      efficiency: acVal > 0 ? dcVal / acVal : 0,
      avgBatteryTemp: Number(dc?.avgTemp || 0),
    };
  }
}
