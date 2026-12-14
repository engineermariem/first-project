import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello ingénieur';
  }
  getHealth(): any {
    return {status :'healthy', code: 200, message: 'API is healthy'};
  }
}
