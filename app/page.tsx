import Link from "next/link";
import { CatalogBackground } from "@/components/CatalogBackground";
import { HomeCatalogSections } from "@/components/HomeCatalogSections";
import { HomeFaqAccordion } from "@/components/HomeFaqAccordion";
import { CommunityFeedback } from "@/components/CommunityFeedback";
import { ProfileAvatars } from "@/components/ProfileAvatars";
import { serializeJsonLd } from "@/lib/json-ld";
import { createPublicPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import localFont from "next/font/local";

const fraunces = localFont({
  src: "../public/fonts/Fraunces-Variable.woff2",
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
});

const homepageDescription =
  "Explore open-source AI agents. Compare setup requirements, source repositories, and documented access across coding, research, content, and automation projects.";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "AgentNine",
        description: homepageDescription,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        url: SITE_URL,
        name: "AgentNine",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
        sameAs: [
          "https://github.com/Nilesh1735/AgentNine",
          "https://www.linkedin.com/company/agentnine/",
          "https://x.com/agentninepro",
          "https://www.instagram.com/agentnine.pro",
        ],
        subOrganization: {
          "@type": "Organization",
          "@id": "https://agentninestudio.com/#organization",
          name: "AgentNine Studio",
          url: "https://agentninestudio.com/",
          description: "Web, app, AI automation and digital marketing agency.",
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <main id="main-content" className={fraunces.variable}>
        <section className={`${fraunces.variable} catalog-cover gallery-cover`}>
          <CatalogBackground />
        </section>
        <HomeCatalogSections />
        <section className="section standards-section new-standards">
          <div className="container">
            <div className="standards-intro">
              <p className="eyebrow">What each record includes</p>
              <h2>Check source, setup, and access.</h2>
              <p>Each listing keeps those details separate so you can review them before a first run.</p>
            </div>
            <div className="standards-list">
              <div className="feature-item"><span className="feature-number">A</span><h3>Source</h3><p>Open the project repository and review the release or commit behind the record.</p></div>
              <div className="feature-item"><span className="feature-number">B</span><h3>Setup</h3><p>Check installation commands, environment requirements, and first-run guidance.</p></div>
              <div className="feature-item"><span className="feature-number">C</span><h3>Access</h3><p>Review network, file, memory, port, and provider details before local execution.</p></div>
            </div>
          </div>
        </section>
        <section className="section faq-section">
          <div className="container faq-layout">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>Questions about listings and setup</h2>
              <p>See what a verification mark means, where listing details come from, and what to check before running a project.</p>
            </div>
            <HomeFaqAccordion />
          </div>
        </section>
        <CommunityFeedback />
        <section className="section founder-invite" aria-labelledby="founder-invite-title">
          <div className="container founder-invite-layout">
            <div>
              <p className="eyebrow">The people behind AgentNine</p>
              <h2 id="founder-invite-title">Build AgentNine with us.</h2>
              <p>
                Help make AI agent projects easier to evaluate.{" "}
                <Link href="/join">Contribute to AgentNine.</Link>
              </p>
            </div>
            <div className="founder-invite-avatars">
              <ProfileAvatars size={76} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export const metadata = {
  ...createPublicPageMetadata({
    title: "Open-Source AI Agent Directory: Setup Guides",
    description: homepageDescription,
    path: "/",
  }),
  title: { absolute: "Open-Source AI Agent Directory: Setup Guides | AgentNine" },
};
