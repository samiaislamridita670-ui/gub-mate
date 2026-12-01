import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  secret: process.env.BETTER_AUTH_SECRET,

  baseURL: process.env.BETTER_AUTH_URL,

  user: {
    additionalFields: {
      studentId: { type: "string", required: false, input: true },
      department: { type: "string", required: false, input: true },
      batch: { type: "string", required: false, input: true },
      phone: { type: "string", required: false, input: true },
      bio: { type: "string", required: false, input: true },
    },
  },

  emailAndPassword: {
    enabled: true,

    // Email sending configuration না হওয়া পর্যন্ত
    // Registration-এর পর Verification বাধ্যতামূলক নয়।
    requireEmailVerification: false,

    minPasswordLength: 8,
    maxPasswordLength: 128,
  },

  trustedOrigins: [
    "http://localhost:3000",
  ],
});
