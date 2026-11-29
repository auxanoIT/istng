import Image from "@/components/ui/site-image";
import Link from "@/components/ui/site-link";
import { ArrowUpRight } from "lucide-react";
import { insightTopicPath, insightTopics } from "@/data/insight-topics";
import { solutionPillars } from "@/data/enterprise-solutions";
import type { EditorialCard } from "@/lib/resources";
import styles from "./insight-topics.module.css";

const copy: Record<string, { title: string; description: string }> = {
  "solar-energy": { title: "Solar Energy", description: "Panels, batteries, costs and installation." },
  "data-centre-infrastructure": { title: "Data Centre Infrastructure", description: "Planning, equipment deployment and reliable operations." },
  "network-structured-cabling": { title: "Networking & Cabling", description: "Structured cabling, fibre and network performance." },
  "server-storage-hardware": { title: "Servers & Storage", description: "Computing, storage and hardware selection." },
  "security-surveillance": { title: "Security & Surveillance", description: "CCTV, access control and premises security." },
  "it-services-support": { title: "IT Services & Support", description: "Technical guidance, maintenance and everyday support." },
};

export function InsightTopicNavigation({ posts }: { posts: EditorialCard[] }) {
  return <section aria-labelledby="insight-topics-title" data-insight-topics data-article-count={posts.length}>
    <h2 id="insight-topics-title" className={styles.heading}>What would you like to understand?</h2>
    <h3 className={styles.label}>Browse by topic</h3>
    <ul className={styles.grid}>
      {insightTopics.map(topic => {
        const featured = topic.slug === "solar-energy";
        const content = copy[topic.slug];
        const pillar = solutionPillars.find(item => item.slug === topic.slug)!;
        const image = featured
          ? { src: "/image/insights/solar-energy-hub.webp", alt: "Home with rooftop solar panels" }
          : pillar.image;
        return <li key={topic.slug} className={featured ? styles.featured : styles.item}>
          <Link href={insightTopicPath(topic.slug)} className={styles.card}>
            <div className={styles.image}>
              <Image src={image.src} alt={image.alt} fill sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 640px) 120px, 84px"} className={styles.photo} />
            </div>
            <div className={styles.copy}>
              <h3>{content.title}</h3>
              <p>{content.description}</p>
              {featured && <span className={styles.action}><ArrowUpRight size={20} aria-hidden="true" />Explore solar insights</span>}
            </div>
            {!featured && <ArrowUpRight className={styles.arrow} size={22} aria-hidden="true" />}
          </Link>
        </li>;
      })}
    </ul>
  </section>;
}
