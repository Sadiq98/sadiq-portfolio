function requiredPublicEnv(name: string, value: string | undefined): string {
  const normalized = value?.trim();
  if (!normalized) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return normalized;
}

export const site = {
  url: requiredPublicEnv("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL),
  name: requiredPublicEnv("NEXT_PUBLIC_SITE_NAME", process.env.NEXT_PUBLIC_SITE_NAME),
  initials: requiredPublicEnv("NEXT_PUBLIC_SITE_INITIALS", process.env.NEXT_PUBLIC_SITE_INITIALS),
  avatar: requiredPublicEnv("NEXT_PUBLIC_SITE_AVATAR", process.env.NEXT_PUBLIC_SITE_AVATAR),
  avatar1: requiredPublicEnv("NEXT_PUBLIC_SITE_AVATAR1", process.env.NEXT_PUBLIC_SITE_AVATAR1),
  title: requiredPublicEnv("NEXT_PUBLIC_SITE_TITLE", process.env.NEXT_PUBLIC_SITE_TITLE),
  location: requiredPublicEnv("NEXT_PUBLIC_SITE_LOCATION", process.env.NEXT_PUBLIC_SITE_LOCATION),
  phoneCountryCode: requiredPublicEnv(
    "NEXT_PUBLIC_PHONE_COUNTRY_CODE",
    process.env.NEXT_PUBLIC_PHONE_COUNTRY_CODE,
  ),
  email: requiredPublicEnv("NEXT_PUBLIC_EMAIL", process.env.NEXT_PUBLIC_EMAIL),
  whatsappPhone: requiredPublicEnv(
    "NEXT_PUBLIC_WHATSAPP_PHONE",
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE,
  ),
  callPhone: requiredPublicEnv("NEXT_PUBLIC_CALL_PHONE", process.env.NEXT_PUBLIC_CALL_PHONE),
  whatsapp: requiredPublicEnv(
    "NEXT_PUBLIC_WHATSAPP_URL",
    process.env.NEXT_PUBLIC_WHATSAPP_URL,
  ),
  linkedin: requiredPublicEnv(
    "NEXT_PUBLIC_LINKEDIN_URL",
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
  ),
  github: requiredPublicEnv("NEXT_PUBLIC_GITHUB_URL", process.env.NEXT_PUBLIC_GITHUB_URL),
  live: requiredPublicEnv(
    "NEXT_PUBLIC_PHOENIX_LIVE_URL",
    process.env.NEXT_PUBLIC_PHOENIX_LIVE_URL,
  ),
  description: requiredPublicEnv(
    "NEXT_PUBLIC_SITE_DESCRIPTION",
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
  ),
  summary: [
    requiredPublicEnv(
      "NEXT_PUBLIC_PROFILE_SUMMARY_1",
      process.env.NEXT_PUBLIC_PROFILE_SUMMARY_1,
    ),
    requiredPublicEnv(
      "NEXT_PUBLIC_PROFILE_SUMMARY_2",
      process.env.NEXT_PUBLIC_PROFILE_SUMMARY_2,
    ),
  ],
};

export type SiteProfile = typeof site;
