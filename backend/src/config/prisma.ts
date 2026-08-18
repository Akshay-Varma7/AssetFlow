import "dotenv/config";//enough
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";//imp + new

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({//s0
  connectionString,
});

export const Prisma = new PrismaClient({//s1
  adapter,
});