import type { GetServerSideProps } from "next";
import { absoluteUrl } from "../lib/seo";
import {
  buildSitemapXml,
  catalogSitemapEntries,
  type SitemapEntry,
} from "../lib/sitemap";

function SiteMap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const { getAllPostSummaries } = await import("../lib/blog/posts");
  const posts = getAllPostSummaries();
  const today = new Date().toISOString().slice(0, 10);
  const latestPostDate =
    posts[0]?.updatedAt ?? posts[0]?.publishedAt ?? today;

  const catalogEntries = catalogSitemapEntries(today).map((entry) =>
    entry.loc === absoluteUrl("/blog")
      ? { ...entry, lastmod: latestPostDate }
      : entry,
  );

  const blogEntries: SitemapEntry[] = posts.map((post) => ({
    loc: absoluteUrl(`/blog/${post.slug}`),
    lastmod: post.updatedAt ?? post.publishedAt,
    changefreq: "monthly",
    priority: "0.6",
  }));

  // Tag pages stay out: they are noindex and only repeat the article list.
  const sitemap = buildSitemapXml(catalogEntries.concat(blogEntries));

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default SiteMap;
