import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/site-link";
import { Container } from "@/components/ui/container";
import styles from "./solar-financing-banner.module.css";

export function SolarFinancingBanner() {
  return (
    <section className={styles.section} aria-labelledby="home-solar-financing-title">
      <Container>
        <div className={styles.banner}>
          <div className={styles.copy}>
            <h2 id="home-solar-financing-title">Go Solar. <span>Spread the Cost.</span></h2>
            <p>Explore instalment financing for your home or business.</p>
          </div>
          <div className={styles.action}>
            <Link href="/solar-financing" className={styles.button}>
              Explore Solar Financing <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <p>Subject to eligibility, credit approval and lender terms.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
