import type { GetStaticPaths, GetStaticProps } from "next";
import ProblemLandingView from "../../components/organism/home/ProblemLandingView";
import { PROBLEM_LANDINGS, problemLandingBySlug } from "../../lib/problemLandings";

type Props = { slug: string };

export default function ProblemLandingPage({ slug }: Props) {
  return <ProblemLandingView slug={slug} />;
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: PROBLEM_LANDINGS.filter((landing) => landing.slug !== "ordini-ddt").map((landing) => ({
    params: { slug: landing.slug },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async (context) => {
  const slug = typeof context.params?.slug === "string" ? context.params.slug : "";
  if (!problemLandingBySlug(slug) || slug === "ordini-ddt") {
    return { notFound: true };
  }
  return { props: { slug } };
};
