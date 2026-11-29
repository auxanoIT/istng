import { getInsightTopicMetadata, InsightTopicPage } from "@/components/resources/insight-topic-page";
import { EditorialArticle, getEditorialMetadata } from "@/components/resources/editorial-article";
import { getEditorialArticle } from "@/lib/resources";
import { permanentRedirect } from "next/navigation";
import { resourcePath } from "@/data/resource-sections";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string; cluster: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug, cluster } = await params;
  const post = await getEditorialArticle("insights", cluster);
  return post?.topic === slug ? getEditorialMetadata("insights", cluster) : getInsightTopicMetadata(slug, cluster);
}

export default async function Page({ params }: Props) {
  const { slug, cluster } = await params;
  const post = await getEditorialArticle("insights", cluster);
  if (post?.topic === slug && (post.slug !== cluster || post.cluster?.topic === slug)) permanentRedirect(resourcePath("insights", post.slug, post.topic, post.cluster));
  return post?.topic === slug ? <EditorialArticle section="insights" slug={cluster} /> : <InsightTopicPage slug={slug} clusterSlug={cluster} />;
}
