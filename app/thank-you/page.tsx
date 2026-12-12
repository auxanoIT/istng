import { ArrowLeft, ArrowRight, Check, Wallet } from "lucide-react";
import Image from "@/components/ui/site-image";
import Link from "@/components/ui/site-link";
import { buildMetadata } from "@/lib/seo";
import styles from "./thank-you.module.css";

export const metadata = buildMetadata({
  title: "Thank you for your enquiry",
  description: "Your project enquiry has been received by Integrated Solutions Technology.",
  path: "/thank-you",
  noIndex: true,
});

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const financing = (await searchParams).payment === "instalments";
  return <div className={styles.page}>
    <section className={styles.confirmation} aria-labelledby="thank-you-heading">
      <span className={styles.check} aria-hidden="true"><Check size={36} strokeWidth={2.25} /></span>
      <h1 id="thank-you-heading">Thank you.<br />Your request is with us.</h1>
      <p className={styles.description}>Our team will contact you to discuss your project.</p>
      {financing ? <p className={styles.financing}><Wallet size={25} strokeWidth={1.6} aria-hidden="true" /><span>Your interest in instalment financing has been noted.</span></p> : null}
      <Link href="/" className={styles.home}><ArrowLeft size={18} aria-hidden="true" />Back to home</Link>
    </section>
    <section className={styles.work} aria-labelledby="thank-you-work-heading">
      <h2 id="thank-you-work-heading">See our work in action.</h2>
      <Link href="/resources/case-studies" className={styles.card}>
        <div className={styles.photo}><Image src="/integrated-assets/images/rooftop-solar-panel-technicians.webp" alt="Two Nigerian technicians checking a rooftop solar installation" fill sizes="(min-width: 700px) 520px, 100vw" /></div>
        <div className={styles.cardCopy}>
          <h3>Solar installations, designed around real needs.</h3>
          <p>Explore our work for homes and businesses.</p>
          <span className={styles.cardLink}>View case studies <ArrowRight size={19} aria-hidden="true" /></span>
        </div>
      </Link>
    </section>
  </div>;
}
