export const ENV = {
  COURSERA_CERT_URL:
    process.env.NEXT_PUBLIC_COURSERA_CERT_URL ||
    'https://www.coursera.org/account/accomplishments/specialization/KPB6ASMSLRES',
  RAPIDLY_AI_URL:
    process.env.NEXT_PUBLIC_RAPIDLY_AI_URL ||
    'https://www.rapidly-ai.com',
  GITHUB_URL:
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    'https://github.com/Sultan-Abbas',
  EMAIL:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    'msultanabbas.se@gmail.com',
  PHONE:
    process.env.NEXT_PUBLIC_CONTACT_PHONE ||
    '+92 308 7700052',
} as const;

export const COURSERA_CERT_URL = ENV.COURSERA_CERT_URL;
export const RAPIDLY_AI_URL = ENV.RAPIDLY_AI_URL;
