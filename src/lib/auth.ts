import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/server/db";

const allowedDomains = [
  "freightos.com",
  "7lfreight.com",
  "clearit.com",
];

export const authOptions = {} as unknown;


