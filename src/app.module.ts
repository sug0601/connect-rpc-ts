import { Module } from '@nestjs/common';
import { HelloModule } from './app/hello/hello.module';
import { ConnectRPCModule } from './service/connct-rpc/connect-services.module';

@Module({
  imports: [ConnectRPCModule, HelloModule],
})
export class AppModule {}
