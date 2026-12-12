import { ArrowRight, Plus } from "lucide-react";
import Image from "@/components/ui/site-image";
import Link from "@/components/ui/site-link";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import styles from "./financing.module.css";

const path = "/solar-financing";
const enquiry = "/book-consultation?service=Solar%20Energy%20%26%20Power%20Solutions&payment=instalments#project-enquiry";
const description = "Explore solar instalment financing in Nigeria for your home or business. Understand contributions, required documents and the steps from quotation to installation.";
export const metadata = buildMetadata({ title: "Solar Financing in Nigeria | Go Solar, Spread the Cost", description, path, imagePath: "/image/financing/smiling-homeowner.webp", imageAlt: "Nigerian homeowner enjoying her solar-powered home" });

const steps = [
  { title: "Plan your solar system", text: "We assess your needs and prepare an itemised quotation.", art: "quote" },
  { title: "Explore financing", text: "With your permission, we refer you for assessment.", art: "conversation" },
  { title: "Review and agree", text: "Confirm your contribution, repayment schedule and written terms.", art: "agreement" },
  { title: "Installation and handover", text: "After full payment reaches us, we install your system.", art: "home" },
] as const;
const requirements = [
  { title: "Your itemised solar quotation", text: "Equipment and installation breakdown.", art: "quote" },
  { title: "6–12 months of bank statements", text: "For the provider’s financial review.", art: "statement" },
  { title: "Two guarantors", text: "Confirmed by the finance provider.", art: "people" },
  { title: "Guarantor identification and photographs", text: "Valid ID and recent photographs.", art: "identification" },
] as const;
const faqs = [
  { question: "Can I enquire before choosing a solar system?", answer: "Yes. We can assess your needs and prepare a suitable quotation before you explore financing." },
  { question: "How much do I need to contribute?", answer: "The normal customer contribution is 30–40% of your quotation. The finance provider confirms the contribution required for your application after assessment." },
  { question: "How is the 4% monthly flat interest calculated?", answer: "Monthly interest is 4% of the original amount financed, rather than the remaining balance. For example, ₦1,000,000 financed attracts ₦40,000 interest each month, in addition to principal repayments. Ask the provider to confirm the full repayment schedule, any fees and total repayable before signing." },
  { question: "How long is the repayment period?", answer: "The finance provider confirms your repayment period and monthly schedule in your offer. Review these details before accepting the agreement." },
  { question: "Do I need two guarantors?", answer: "Yes. The financing process requires two guarantors, their valid identification and recent photographs. The finance provider confirms the guarantors and its documentation requirements." },
  { question: "Does an enquiry guarantee financing approval?", answer: "No. Integrated Solutions Technology assesses and installs your solar system. Financing approval is the finance provider’s decision, following its eligibility, financial and credit checks." },
  { question: "When does full ownership transfer?", answer: "Full ownership transfers after you complete repayment, according to your signed financing agreement. Confirm the ownership conditions with the provider before signing." },
  { question: "What happens if I miss a repayment?", answer: "Contact the finance provider promptly. Your signed agreement sets out the consequences of missed payments, including any charges and recovery conditions. Make sure you understand these before accepting financing." },
];

type Art = typeof steps[number]["art"] | typeof requirements[number]["art"];
function Illustration({ kind }: { kind: Art }) {
  return <svg viewBox="0 0 160 130" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {(kind === "quote" || kind === "statement" || kind === "agreement") && <><path d="M35 13h66l22 22v80H35z" fill="white" /><path d="M101 13v23h22M49 34h28M49 50h56M49 63h56" /><path d="M49 76h28M49 89h23" stroke="#b7ac9b" /></>}
    {kind === "quote" && <g stroke="#ff9a48"><path d="m85 82-13 23h39l13-23zM79 94h39M96 82l-13 23M110 82l-13 23" /></g>}
    {kind === "statement" && <g stroke="#ff9a48"><path d="M80 104V92h10v12M96 104V82h10v22M112 104V72h10v32M79 82l19-12 9 2 16-16M113 56h10v10" /></g>}
    {kind === "agreement" && <><path d="M48 98c30-35-5-17 4 0 6 8 14-17 19-6s9 3 15 0" stroke="#ff9a48" /><path d="m104 99 24-49 10 5-24 49-13 11z" fill="#ff9a48" /><path d="m128 50 4-8q3-4 7-2l3 2q3 2 1 6l-5 7M104 99l10 5" /></>}
    {kind === "conversation" && <><path d="M65 17h63q8 0 8 8v52q0 8-8 8h-10v18L99 85H82M80 34h40M80 47h40M92 60h28" fill="white" /><path d="M23 49h55q9 0 9 9v31q0 9-9 9H55l-20 18V98H23q-9 0-9-9V58q0-9 9-9z" fill="white" /><g fill="#ff9a48" stroke="none"><circle cx="32" cy="74" r="5" /><circle cx="51" cy="74" r="5" /><circle cx="70" cy="74" r="5" /></g></>}
    {kind === "home" && <><path d="m15 75 27-43h69l29 43H15zM29 75v40M126 76v19M53 115V87h22v28M85 87h15v15H85z" fill="white" /><g stroke="#ff9a48"><path d="m43 41-16 26h75l17-26zM35 54h75M65 41 49 67M91 41 75 67M77 14v9M56 17l5 8M97 17l-5 8" /></g><circle cx="122" cy="102" r="22" fill="white" /><path d="m111 102 8 8 15-17" stroke="#ff9a48" /></>}
    {kind === "people" && <><path d="M18 114V90q0-19 28-19t28 19v24M85 114V90q0-19 28-19t28 19v24" fill="white" /><path d="M88 89q0-16 24-16t24 16v25H88z" fill="#ff9a48" stroke="none" /><circle cx="46" cy="49" r="20" fill="white" /><circle cx="112" cy="49" r="20" fill="white" /><path d="M26 46q-3-30 21-25 22-2 19 25l-12-16q-6 15-28 16M92 44q-3-29 20-23 23-2 20 23l-13-13q-8 14-27 13" fill="currentColor" /><circle cx="80" cy="101" r="23" fill="white" /><path d="m69 101 8 8 15-18" stroke="#ff9a48" /></>}
    {kind === "identification" && <><rect x="14" y="21" width="112" height="68" rx="6" fill="white" /><path d="M70 40h40M70 54h31M70 68h25" /><circle cx="43" cy="45" r="10" fill="#ff9a48" stroke="none" /><path d="M27 75V65q16-17 32 0v10z" fill="#ff9a48" stroke="none" /><g transform="rotate(12 117 90)"><rect x="94" y="66" width="47" height="53" rx="3" fill="white" /><circle cx="117" cy="83" r="8" /><path d="M103 107v-9q14-13 28 0v9z" fill="#ff9a48" stroke="none" /></g></>}
  </svg>;
}
function EnquiryLink() { return <Link href={enquiry} className={styles.button}>Discuss Solar Financing <ArrowRight size={19} aria-hidden="true" /></Link>; }

export default function SolarFinancingPage() {
  return <div className={styles.page}>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "WebPage", name: "Solar Financing in Nigeria", description, url: absoluteUrl(path) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Solar Financing", item: absoluteUrl(path) }] },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    ]} />
    <section className={styles.hero} aria-labelledby="financing-title">
      <Container className={styles.heroGrid}>
        <div className={styles.heroCopy}><h1 id="financing-title">Go Solar.<br /><span>Spread the Cost.</span></h1><p>Explore instalment financing for a solar system designed around your home or business.</p><EnquiryLink /><small>Subject to eligibility, credit approval and lender terms.</small></div>
        <div className={styles.heroPhoto}><Image src="/image/financing/smiling-homeowner.webp" alt="Smiling Nigerian homeowner on a terrace with rooftop solar panels in the background" fill preload sizes="(min-width: 900px) 50vw, 100vw" quality={75} /></div>
      </Container>
    </section>
    <section className={styles.section} aria-labelledby="journey-title"><Container><h2 id="journey-title">From your quotation to your installation.</h2><ol className={styles.steps}>{steps.map((step, index) => <li key={step.title}><div className={styles.stepArt}><Illustration kind={step.art} /></div><span className={styles.number}>{String(index + 1).padStart(2, "0")}</span><div className={styles.stepCopy}><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol></Container></section>
    <section className={styles.glance} aria-labelledby="glance-title"><Container><h2 id="glance-title">Financing at a glance</h2><dl className={styles.figures}><div><dt>Normal customer contribution</dt><dd><strong>30–40%</strong></dd></div><div><dt>Interest rate</dt><dd><strong>4% monthly flat</strong><p>Based on the original amount financed,<br className={styles.desktopBreak} /> not a reducing balance.</p></dd></div></dl></Container></section>
    <section className={`${styles.section} ${styles.documents}`} aria-labelledby="prepare-title"><Container><h2 id="prepare-title">Prepare once. Know what comes next.</h2><ul className={styles.cards}>{requirements.map(item => <li key={item.title}><Illustration kind={item.art} /><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul></Container></section>
    <section className={styles.faq} aria-labelledby="faq-title"><Container><h2 id="faq-title">Clear answers before you decide.</h2><div className={styles.questions}>{faqs.map((faq, index) => <details key={faq.question} open={index === 0}><summary>{faq.question}<Plus size={20} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></Container></section>
    <section className={styles.closing} aria-labelledby="next-title"><Container><h2 id="next-title">Start with the right solar system.</h2><p>Tell us what you need to power. We’ll help you explore your next step.</p><EnquiryLink /><small>An enquiry does not guarantee financing approval.</small></Container></section>
  </div>;
}
