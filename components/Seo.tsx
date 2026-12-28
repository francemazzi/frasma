import Head from "next/head";
import {
  absoluteUrl,
  SHARE_IMAGE,
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_WIDTH,
  SITE_NAME,
} from "../lib/seo";

type SeoProps = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** With `noindex`: crawlers may still follow the links on the page. */
  follow?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  feedUrl?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

function buildJsonLd(
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
) {
  if (!jsonLd) return null;

  if (Array.isArray(jsonLd)) {
    return {
      "@context": "https://schema.org",
      "@graph": jsonLd,
    };
  }

  return {
    "@context": "https://schema.org",
    ...jsonLd,
  };
}

export default function Seo({
  title,
  description,
  ogTitle,
  ogDescription,
  path = "/",
  image = SHARE_IMAGE,
  type = "website",
  noindex = false,
  follow = false,
  publishedTime,
  modifiedTime,
  tags,
  feedUrl,
  jsonLd,
}: SeoProps) {
  const socialTitle = ogTitle || title;
  const socialDescription = ogDescription || description;
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const isCompactShareImage = imageUrl === SHARE_IMAGE;
  const robots = noindex
    ? `noindex,${follow ? "follow" : "nofollow"}`
    : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";
  const structuredData = buildJsonLd(jsonLd);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />
      {feedUrl && (
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE_NAME} Blog RSS`}
          href={feedUrl}
        />
      )}
      <link rel="icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="apple-touch-icon" href="/logo-frasma.png" />

      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={socialDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={socialTitle} />
      {isCompactShareImage && (
        <>
          <meta property="og:image:width" content={String(SHARE_IMAGE_WIDTH)} />
          <meta
            property="og:image:height"
            content={String(SHARE_IMAGE_HEIGHT)}
          />
          <meta property="og:image:type" content="image/png" />
        </>
      )}

      <meta
        name="twitter:card"
        content={isCompactShareImage ? "summary" : "summary_large_image"}
      />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={socialDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" &&
        tags?.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}

      <meta name="application-name" content={SITE_NAME} />
      <meta name="apple-mobile-web-app-title" content={SITE_NAME} />
      <meta name="theme-color" content="#f7f4ec" />

      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <link rel="home" href={absoluteUrl("/")} />
    </Head>
  );
}
