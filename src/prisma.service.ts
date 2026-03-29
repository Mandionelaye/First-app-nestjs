import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({ accelerateUrl: process.env.DATABASE_URL! });
  }
  async onModuleInit() {
    // C'est ici que la connexion se valide
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
