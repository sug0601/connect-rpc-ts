// hello.module.ts
import { Module, OnModuleInit } from '@nestjs/common';
import { HelloService as HelloServiceSchema } from 'generated/proto/hello_connect';
import { ConnectRPCModule } from 'src/service/connct-rpc/connect-services.module';
import { ConnectServicesRegistry } from 'src/service/connct-rpc/connect-services.registry';
import { HelloService } from './hello.service';

@Module({
  imports: [ConnectRPCModule],
  providers: [HelloService],
  exports: [HelloService],
})
export class HelloModule implements OnModuleInit {
  constructor(
    private readonly helloService: HelloService,
    private readonly registry: ConnectServicesRegistry,
  ) {}

  onModuleInit() {
    this.registry.register({
      schema: HelloServiceSchema,
      implementation: {
        sayHello: (req) => this.helloService.sayHello(req),
      },
    });
  }
}
