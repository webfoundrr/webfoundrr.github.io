import type { Metadata } from "next";

export const siteConfig = {
  name: "markcode.space",
  personName: "Марк Мухарамов",
  alternateName: "Mark Mukharamov",
  jobTitle: "Frontend-разработчик",
  description:
    "Марк Мухарамов (Mark Mukharamov) — фронтенд-разработчик и энтузиаст информационной безопасности из Екатеринбурга. Портфолио: веб-проекты, Minecraft-серверы Центрального университета и CTF.",
  url: "https://webfoundrr.github.io",
  basePath: "",
  ogImage: "/og-image.png",
  creator: "@webf0under",
  github: "https://github.com/webfoundrr",
  authors: [
    {
      name: "Марк Мухарамов",
      url: "https://markcode.space",
    },
  ],
  keywords: [
    "Марк Мухарамов",
    "Мухарамов Марк",
    "Mark Mukharamov",
    "Mukharamov Mark",
    "портфолио",
    "фронтенд-разработчик",
    "разработчик",
    "программирование",
    "digital garden",
    "веб-разработка",
    "TypeScript",
    "Next.js",
    "React",
    "Angular",
    "информационная безопасность",
    "CTF",
    "Minecraft",
    "Екатеринбург",
    "Центральный университет",
  ],
} as const;

/** Absolute URL of a page, with the trailing slash used by the static export. */
export function pageUrl(path = "/"): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${siteConfig.url}/${clean}/` : `${siteConfig.url}/`;
}

/** Absolute URL of a file in `public/`. */
export function assetUrl(path: string): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.personName} (${siteConfig.alternateName})`,
    template: `%s | ${siteConfig.personName}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  publisher: siteConfig.personName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: pageUrl("/"),
  },
  openGraph: {
    type: "profile",
    locale: "ru_RU",
    url: pageUrl("/"),
    title: `${siteConfig.personName} (${siteConfig.alternateName})`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    firstName: "Марк",
    lastName: "Мухарамов",
    username: "webfoundrr",
    images: [
      {
        url: assetUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: `${siteConfig.personName} — ${siteConfig.jobTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.personName} (${siteConfig.alternateName})`,
    description: siteConfig.description,
    images: [assetUrl(siteConfig.ogImage)],
    creator: siteConfig.creator,
  },
  icons: {
    icon: [
      { url: `${siteConfig.basePath}/favicon.ico` },
      {
        url: `${siteConfig.basePath}/favicon-16x16.png`,
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: `${siteConfig.basePath}/apple-icon.png`,
  },
  manifest: `${siteConfig.basePath}/site.webmanifest`,
};

/**
 * Person + WebSite structured data. Search engines use these to connect the
 * site with the name queries "Марк Мухарамов" / "Мухарамов Марк".
 */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.personName,
  alternateName: siteConfig.alternateName,
  url: siteConfig.url,
  image: assetUrl(siteConfig.ogImage),
  description: siteConfig.description,
  jobTitle: siteConfig.jobTitle,
  worksFor: {
    "@type": "Organization",
    name: "CentralCamp",
  },
  knowsAbout: [
    "Frontend-разработка",
    "TypeScript",
    "React",
    "Next.js",
    "Информационная безопасность",
    "CTF",
    "Minecraft-серверы",
  ],
  sameAs: [siteConfig.github],
} as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: `${siteConfig.personName} (${siteConfig.alternateName})`,
  url: siteConfig.url,
  inLanguage: "ru-RU",
  author: {
    "@type": "Person",
    name: siteConfig.personName,
    url: siteConfig.url,
  },
} as const;

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = pageUrl(path);
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : assetUrl(image)
    : assetUrl(siteConfig.ogImage);
  const ogTitle = title ?? `${siteConfig.personName} (${siteConfig.alternateName})`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: ogTitle,
      description: description ?? siteConfig.description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      title: ogTitle,
      description: description ?? siteConfig.description,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
