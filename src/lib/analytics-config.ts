/**
 * Which analytics run, decided at build time from environment variables (server side only:
 * VERCEL and VERCEL_ENV are not exposed to the browser). Nothing runs in development or on
 * Vercel preview deployments, so test visits never land in the numbers.
 *
 * - Google Analytics 4: set NEXT_PUBLIC_GA_ID (G-XXXXXXXXXX) for Production, then redeploy.
 * - Vercel Web Analytics: on by default when deployed on Vercel; switch it on in the
 *   project's Analytics tab. NEXT_PUBLIC_VERCEL_ANALYTICS=0 turns it off.
 *
 * The privacy policy reads these same flags, so it always describes what actually runs.
 */

import { deployEnv } from "./deploy";

const live = deployEnv ? deployEnv === "production" : process.env.NODE_ENV === "production";
const rawGa = process.env.NEXT_PUBLIC_GA_ID?.trim().toUpperCase();

export const gaId: string | null = live && rawGa && /^G-[A-Z0-9]{4,20}$/.test(rawGa) ? rawGa : null;

export const vercelAnalytics: boolean = process.env.VERCEL === "1" && deployEnv === "production" && process.env.NEXT_PUBLIC_VERCEL_ANALYTICS !== "0";
