/**
 * Server-only APK URL registry.
 * Do NOT import this from client components — keeps download links out of the browser bundle.
 */
export const APK_URLS: Record<string, string> = {
  hrms: "https://emerald-android-apks.vercel.app/apks/emerald-hrms.apk",
  prepaid: "https://emerald-android-apks.vercel.app/apks/emerald-prepaid.apk",
  "emerald-loans": "https://emerald-android-apks.vercel.app/apks/emerald-loans.apk",
  "nbfc-admin": "https://emerald-android-apks.vercel.app/apks/nbfc-admin.apk",
};

export function getApkUrl(slug: string): string | undefined {
  return APK_URLS[slug];
}
