import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Metrics API is running';
  }
  getHealth(): string {
    return 'ok';
  }
  getVersion(): string {
    return '0.0.1';
  }
}
