import { ServiceType } from '@bufbuild/protobuf';
import type { ServiceImpl } from '@connectrpc/connect';
import { fastifyConnectPlugin } from '@connectrpc/connect-fastify';
import type { FastifyInstance } from 'fastify';

export interface ConnectRPCServiceConfig {
  schema: ServiceType;
  implementation: ServiceImpl<ServiceType>;
}

export async function setupConnectRPC(
  fastify: FastifyInstance,
  services: ConnectRPCServiceConfig[],
) {
  await fastify.register(fastifyConnectPlugin, {
    routes(router) {
      for (const service of services) {
        router.service(service.schema, service.implementation);
      }
    },
  });
}
