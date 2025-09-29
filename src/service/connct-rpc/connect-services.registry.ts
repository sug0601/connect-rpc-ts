import { Injectable } from '@nestjs/common';
import type { ConnectRPCServiceConfig } from './setup-connect-rpc';

@Injectable()
export class ConnectServicesRegistry {
  private services: ConnectRPCServiceConfig[] = [];

  register(service: ConnectRPCServiceConfig) {
    this.services.push(service);
  }

  getAll(): ConnectRPCServiceConfig[] {
    return this.services;
  }
}
