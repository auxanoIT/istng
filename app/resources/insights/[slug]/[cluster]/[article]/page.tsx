import { notFound, permanentRedirect } from "next/navigation";
import { EditorialArticle, getEditorialMetadata } from "@/components/resources/editorial-article";
import { getEditorialArticle } from "@/lib/resources";
import { resourcePath } from "@/data/resource-sections";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string; cluster: string; article: string }> };

async function resolveArticle(params: Props["params"]) {
  const { slug, cluster, article } = await params;
  const post = await getEditorialArticle("insights", article);
  if (!post || post.topic !== slug || post.cluster?.topic !== slug || post.cluster.slug !== cluster) notFound();
  if (post.slug !== article) permanentRedirect(resourcePath("insights", post.slug, post.topic, post.cluster));
  return post;
}

export async function generateMetadata({ params }: Props) {
  const post = await resolveArticle(params);
  return getEditorialMetadata("insights", post.slug);
}

export default async function Page({ params }: Props) {
  const post = await resolveArticle(params);
  return <EditorialArticle section="insights" slug={post.slug} />;
}
