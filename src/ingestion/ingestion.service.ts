import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleHistory } from '../entities/vehicle-history.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';

import { MeterDto } from './dto/meter.dto';
import { VehicleDto } from './dto/vehicle.dto';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterHistory)
    private readonly meterRepo: Repository<MeterHistory>,

    @InjectRepository(VehicleHistory)
    private readonly vehicleHistoryRepo: Repository<VehicleHistory>,

    @InjectRepository(VehicleLive)
    private readonly vehicleLiveRepo: Repository<VehicleLive>,
  ) {}

  async ingestMeter(data: MeterDto) {
    return this.meterRepo.insert({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
    });
  }

  async ingestVehicle(data: VehicleDto) {
    await this.vehicleHistoryRepo.insert({
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
    });

    await this.vehicleLiveRepo.save({
      vehicleId: data.vehicleId,
      soc: data.soc,
      lastKwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
    });
  }
}
