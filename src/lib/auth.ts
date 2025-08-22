import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/server/db";

const allowedDomains = [
  "freightos.com",
  "7lfreight.com",
  "clearit.com",
];

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: false,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      const email = user.email ?? "";
      const domain = email.split("@").pop()?.toLowerCase();
      return domain ? allowedDomains.includes(domain) : false;
    },
    async session({ session, user }) {
      // Expose minimal fields to the client
      if (session.user) {
        session.user.id = user.id;
        session.user.name = user.name ?? user.email ?? session.user.name ?? null;
        session.user.image = user.image ?? session.user.image ?? null;
        (session as any).isAdmin = user.isAdmin;
        (session as any).leaderboardOptOut = user.leaderboardOptOut;
      }
      return session;
    },
  },
  events: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && account.providerAccountId) {
        // Store Google ID for convenience
        await prisma.user.update({
          where: { id: user.id },
          data: { googleId: account.providerAccountId },
        });
      }
    },
  },
  session: {
    strategy: "database",
  },
  pages: {},
};


