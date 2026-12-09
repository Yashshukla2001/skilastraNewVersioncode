/**
 * Where this build runs, from Vercel's system environment variables (exposed to the build
 * automatically). Locally and on other hosts there is no VERCEL_ENV, so nothing here applies.
 */
export const deployEnv: string | undefined = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;

/** A Vercel preview deployment (branch or pull-request URL): kept out of search results and analytics. */
export const isPreview = deployEnv === "preview";
