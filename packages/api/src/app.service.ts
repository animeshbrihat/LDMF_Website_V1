import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  health() {
    return { status: 'ok', service: 'LDMF API', timestamp: new Date().toISOString() }
  }
}
