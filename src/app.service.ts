import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const nameApp = process.env.NAME_APP;
    return `Hello World ! Bienvenue sur le backend : ${nameApp}`;
  }
}