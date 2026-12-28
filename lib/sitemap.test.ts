import type { GetServerSidePropsContext } from "next";
import { describe, expect, it } from "vitest";
import { getServerSideProps } from "../pages/sitemap.xml";
import { getAllPostSummaries } from "./blog/posts";
import { absoluteUrl } from "./seo";

describe("sitemap.xml", () => {
  it("lists every article and leaves out the noindex tag pages", async () => {
    let body = "";
    const res = { setHeader() {}, write: (chunk: string) => (body += chunk), end() {} };
    await getServerSideProps({ res } as unknown as GetServerSidePropsContext);

    const posts = getAllPostSummaries();
    expect(posts.length).toBeGreaterThan(0);
    posts.forEach((post) => expect(body).toContain(`<loc>${absoluteUrl(`/blog/${post.slug}`)}</loc>`));
    expect(body).not.toContain("/blog/tag/");
  });
});
