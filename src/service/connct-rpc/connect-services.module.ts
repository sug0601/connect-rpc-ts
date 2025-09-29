import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { HttpAdapterHost, ModuleRef } from '@nestjs/core';
import type { FastifyInstance } from 'fastify';
import { ConnectServicesRegistry } from './connect-services.registry';
import { setupConnectRPC } from './setup-connect-rpc';

@Module({
  providers: [ConnectServicesRegistry],
  exports: [ConnectServicesRegistry],
})
export class ConnectRPCModule implements OnApplicationBootstrap {
  constructor(
    private readonly moduleRef: ModuleRef,
    private readonly registry: ConnectServicesRegistry,
  ) {}

  async onApplicationBootstrap() {
    const httpAdapterHost = this.moduleRef.get<HttpAdapterHost>(
      HttpAdapterHost,
      { strict: false },
    );

    const fastify: FastifyInstance = httpAdapterHost.httpAdapter.getInstance();
    if (!fastify) return;

    fastify.removeContentTypeParser('application/json');

    const services = this.registry.getAll();
    console.log('Registering Connect RPC services:', services);

    await setupConnectRPC(fastify, services);
  }
}
