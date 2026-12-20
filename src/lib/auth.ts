import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin, emailOTP, haveIBeenPwned } from "better-auth/plugins";
import { Resend } from "resend";

import { db } from "@/db";
import * as schema from "@/db/schema";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  // Counts live in Postgres so every Vercel instance shares them.
  // Only active in production; `next dev` is never limited.
  rateLimit: {
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
      "/email-otp/send-verification-otp": { window: 60, max: 3 },
      "/email-otp/request-password-reset": { window: 60, max: 3 },
      "/email-otp/reset-password": { window: 60, max: 5 },
      "/email-otp/verify-email": { window: 60, max: 5 },
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    // A password reset signs the account out everywhere else.
    revokeSessionsOnPasswordReset: true,
    minPasswordLength: 10,
  },

  emailVerification: {
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  plugins: [
    emailOTP({
      overrideDefaultEmailVerification: true,
      async sendVerificationOTP({ email, otp, type }) {
        // Note: Avoid awaiting inside sendVerificationOTP in production if you want
        // to prevent timing-based user enumeration attacks, or use fire-and-forget.
        const subjectMap = {
          "sign-in": "Your Hatchaven sign-in code",
          "email-verification": "Verify your Hatchaven email",
          "forget-password": "Reset your Hatchaven password",
          "change-email": "Confirm your new Hatchaven email",
        } as const;

        if (process.env.NODE_ENV !== "production") {
          console.log(`[dev] ${type} OTP for ${email}: ${otp}`);
        }

        const { error } = await resend.emails.send({
          from:
            process.env.RESEND_FROM_EMAIL ??
            "Hatchaven <noreply@hatchhavenacres.com>",
          to: email,
          subject: subjectMap[type],
          html: `
            <div style="font-family: sans-serif; max-width: 420px; margin: 0 auto;">
              <h2>Hatchaven Verification Code</h2>
              <p>Use the code below to complete your ${type.replace("-", " ")}:</p>
              <p style="font-size: 28px; font-weight: 700; letter-spacing: 6px; font-family: monospace;">
                ${otp}
              </p>
              <p style="color: #666; font-size: 13px;">This code expires in 5 minutes.</p>
            </div>
          `,
        });

        if (error) {
          throw new Error(`Failed to send OTP email: ${error.message}`);
        }
      },
    }),
    admin({ defaultRole: "customer" }),
    haveIBeenPwned({
      customPasswordCompromisedMessage:
        "This password has appeared in a data breach. Please choose a different one.",
    }),
    nextCookies(),
  ],
});
