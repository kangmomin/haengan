import { PrismaClient } from "@prisma/client";

// dev 핫리로드 시 커넥션 누수를 막기 위해 globalThis에 캐싱 (Prisma 공식 패턴)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
