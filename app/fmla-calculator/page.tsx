import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import FMLACalculator from "@/components/FMLACalculator";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/fmla-calculator`;

export const metadata: Metadata = {
  title: "FMLA Calculator – Check Eligibility & Remaining Leave",
  description: "Estimate federal FMLA eligibility, 12- or 26-week leave entitlement, and remaining hours using your employer’s leave-year method.",
  alternates: { canonical: PAGE_URL },
  openGraph: { title: "FMLA Calculator – Check Eligibility & Remaining Leave", description: "Estimate federal FMLA eligibility and remaining job-protected leave hours with a free interactive calculator.", url: PAGE_URL, siteName: "ConvertImageNow", type: "website", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "FMLA Calculator – Eligibility & Leave Balance", description: "Estimate federal FMLA eligibility and remaining leave.", images: [DEFAULT_TWITTER_IMAGE] },
};

const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FMLA Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any modern web browser",
  url: PAGE_URL,
  description: "Educational estimator for general federal FMLA eligibility and remaining leave based on entered work and leave information.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQS = [
  {
    q: "Who is generally eligible for federal FMLA leave?",
    a: "Most employees must have worked for the employer for at least 12 months, worked at least 1,250 hours in the 12 months before leave begins, and work at a location where the employer has at least 50 employees within 75 miles. Employer coverage and special rules can also affect eligibility.",
  },
  {
    q: "What is the difference between 12 weeks and 26 weeks of FMLA leave?",
    a: "Eligible employees generally receive up to 12 workweeks of FMLA leave in the applicable 12-month period. Leave to care for a covered servicemember with a serious injury or illness can provide up to 26 workweeks in a single 12-month period, subject to a combined limit for all FMLA reasons.",
  },
  {
    q: "What leave-year methods can an employer use?",
    a: "An employer may use the calendar year, another fixed 12-month year, a period measured forward from the first FMLA leave, or a rolling period measured backward from each leave date. The method in your employer's FMLA policy determines how earlier leave affects your remaining balance.",
  },
  {
    q: "Can FMLA leave be taken intermittently?",
    a: "Often, yes. When medically necessary, FMLA leave may be taken in separate blocks or as a reduced schedule, and it is counted only for the time actually used. Your employer may require medical certification and advance notice where the need for leave is foreseeable.",
  },
  {
    q: "Is this calculator legal advice or an official eligibility decision?",
    a: "No. This calculator is an educational estimate based on the information you enter, not legal advice or an employer determination. Confirm your eligibility and remaining balance with your employer's HR department and review the U.S. Department of Labor's official FMLA guidance for the controlling rules.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
    { "@type": "ListItem", position: 2, name: "Tools", item: SITE_URL + "/tools" },
    { "@type": "ListItem", position: 3, name: "FMLA Calculator", item: PAGE_URL },
  ],
};

export default function FMLACalculatorPage() {
  return <div className="container-page py-10 sm:py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(FAQS, PAGE_URL)) }} />
    <div className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2">/</span><Link href="/tools" className="hover:text-white">Tools</Link><span className="mx-2">/</span><span className="text-slate-200">FMLA Calculator</span></nav>
      <header className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Free federal leave estimator</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">FMLA Calculator</h1><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">Check the general federal FMLA eligibility requirements and estimate how much job-protected leave may remain. Enter your employment details, normal workweek, leave reason, and leave already used.</p><div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300"><span className="rounded-full border border-[#405777] px-3 py-1">Eligibility estimate</span><span className="rounded-full border border-[#405777] px-3 py-1">12- and 26-week limits</span><span className="rounded-full border border-[#405777] px-3 py-1">Leave-year methods</span></div></header>
      <FMLACalculator />
      <section className="prose prose-invert mt-12 max-w-none prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300">
        <h2>How does federal FMLA eligibility work?</h2>
        <p>For most employees, the general federal test includes at least 12 months of employment, at least 1,250 hours actually worked during the 12 months before leave begins, and employment at a worksite where the employer has at least 50 employees within 75 miles. Other coverage and employee-specific rules apply.</p>
        <h2>How much FMLA leave can an eligible employee take?</h2>
        <p>Eligible employees may take up to 12 workweeks of qualifying unpaid, job-protected leave in the applicable 12-month period. Eligible employees taking leave to care for a covered servicemember with a serious injury or illness may have up to 26 workweeks in a single 12-month period, subject to the combined entitlement rules.</p>
        <h2>Why does the employer’s leave-year method matter?</h2>
        <p>An employer may use a calendar year, another fixed 12-month year, a 12-month period measured forward from the first FMLA use, or a rolling 12-month period measured backward from each use. The applicable method affects how previously used leave is counted. Confirm the method in your employer’s FMLA policy.</p>
        <h2>Is FMLA paid leave?</h2>
        <p>Federal FMLA itself generally provides unpaid leave. Employees may be able or required to use accrued paid leave concurrently under certain policies. State paid-family-leave and temporary disability programs are separate and have different eligibility and benefit rules.</p>
        <h2>Can this calculator make an official eligibility decision?</h2>
        <p>No. It is an educational estimate based on the information entered. Your employer is responsible for making the formal eligibility and designation determinations, and special rules may apply. Review the U.S. Department of Labor’s <a href="https://www.dol.gov/agencies/whd/fmla">official FMLA guidance</a>.</p>
        <p className="text-sm text-slate-400">Last reviewed against U.S. Department of Labor FMLA guidance: December 2026.</p>
      </section>
      <section id="faq" className="mt-12">
        <h2 className="text-2xl font-bold text-white">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {FAQS.map((faq) => <details key={faq.q} className="group rounded-xl border border-[#314969] bg-[#172642] p-4">
            <summary className="cursor-pointer list-none font-semibold text-white">{faq.q}<span className="float-right text-blue-300 group-open:rotate-45">+</span></summary>
            <p className="mt-3 text-sm leading-7 text-slate-300">{faq.a}</p>
          </details>)}
        </div>
      </section>
    </div>
  </div>;
}
