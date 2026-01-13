import { describe, it, expect, vitest } from 'vitest';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Prisma Spy Reproduction', () => {
  it('should be able to spy on prisma.user.findMany', async () => {
    const spy = vitest.spyOn(prisma.user, 'findMany')

    await prisma.user.findMany();

    expect(spy).toHaveBeenCalled();
  });
});
