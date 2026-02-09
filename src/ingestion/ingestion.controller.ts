import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private service: IngestionService) {}

  @Post('meter')
  ingestMeter(@Body() body: any) {
    return this.service.ingestMeter(body);
  }

  @Post('vehicle')
  ingestVehicle(@Body() body: any) {
    return this.service.ingestVehicle(body);
  }
}
