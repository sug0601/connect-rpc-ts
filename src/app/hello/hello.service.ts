import { Injectable } from '@nestjs/common';
import { SayHelloRequest, SayHelloResponse } from 'generated/proto/hello_pb';

@Injectable()
export class HelloService {
  sayHello(name: SayHelloRequest): SayHelloResponse {
    return new SayHelloResponse({
      message: `Hello, ${name.name} from NestJS!`,
    });
  }
}
