import { Check } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SponsorOpportunities } from "@/components/sponsor-opportunities";
import { getProducts } from "@/lib/db";
import { breadcrumbSchema, faqSchema, pageMetadata, SITE_NAME } from "@/lib/site";
import { sponsorLogos, sponsors2026 } from "@/lib/sponsors";
import { SponsorGlobe } from "@/components/sponsor-globe";
import { HeroCollage } from "@/components/hero-collage";
import { SectionEdge } from "@/components/section-edge";
export const metadata = pageMetadata({
	title: "Sponsor Outdoor Programs for Veterans",
	description: "Fund travel, lodging, meals, gear, guides, and field access for Veteran and Gold Star family member outdoor experiences through a nonprofit sponsorship.",
	path: "/sponsorships",
});
/** Each partner level's benefits, from the 2027 sponsor flyer. */
const tierBenefits: Record<string, string[]> = {
	"bronze-sponsor": [
		"Reserved table at the Annual Benefit Dinner",
		"Recognition on the website",
		"Recognition through social media",
		"Recognition in annual impact materials",
		"Recognition associated with sponsored events and programs",
	],
	"silver-sponsor": [
		"Reserved corporate table at the Annual Benefit Dinner",
		"Primary sponsor recognition for a designated event or program",
		"Prominent logo placement on applicable event materials and social media",
		"Recognition during opening remarks at the Annual Benefit Dinner",
		"Featured partnership recognition throughout the year",
		"Opportunity for company representatives to attend sponsored events when appropriate",
	],
	"gold-sponsor": [
		"Reserved premium table at the Annual Benefit Dinner",
		"Exclusive recognition as presenting sponsor of a designated experience or initiative",
		"Highest level logo placement",
		"Recognition across marketing, event, and impact materials and social media",
		"Featured recognition during event program and remarks",
		"Customized partnership opportunities",
	],
};
const sponsorFaqs = [
	{
		question: "What does a nonprofit sponsorship fund?",
		answer: "Sponsorships help cover practical program costs such as travel, lodging, meals, field access, guides, equipment, and activity expenses for selected Veterans and Gold Star family members.",
	},
	{
		question: "Can a business sponsor a specific hunt or event?",
		answer: "Yes. Businesses and organizations can ask about supporting a specific scheduled experience or building a custom partnership around a program need, event, service, or location.",
	},
	{
		question: "Are in-kind contributions accepted?",
		answer: "Potential partners can offer land access, lodging, transportation, meals, equipment, professional expertise, event services, or other in-kind support. The team reviews each offer against current program needs.",
	},
	{
		question: "How are mission partners recognized?",
		answer: "Recognition can include the website, event materials, social media, and event participation depending on the partnership. Custom arrangements are discussed directly so expectations are clear.",
	},
];
export default async function SponsorPage() {
	const levels = (await getProducts())
		.filter((item) => item.category === "Sponsorships" && item.slug !== "custom-sponsor")
		.sort((a, b) => a.price - b.price);
	return (
		<>
			<JsonLd data={[
				breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Sponsorships", path: "/sponsorships" }]),
				faqSchema(sponsorFaqs),
			]} />
			<section className="page-hero sponsor-hero">
				<HeroCollage seed={8} />
				<div className="container">
					<Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Sponsorships" }]} />
					<p className="eyebrow">Partnership opportunities</p>
					<h1 className="display">Make the next opportunity possible.</h1>
					<p>
						Choose an opportunity that aligns with your organization&apos;s mission and values. Whether supporting a
						single experience or investing in long-term growth, every partnership helps create opportunities for
						connection, growth, healing, and purpose.
					</p>
					<Link className="button orange" href="#tiers">
						Explore sponsorships
					</Link>
				</div>
				<SectionEdge color="var(--paper)" variant="b" />
			</section>
			<section className="section" id="tiers">
				<div className="container">
					<p className="eyebrow">Partnership benefits</p>
					<h2 className="display section-title">Choose your partnership level.</h2>
					<div className="sponsor-grid">
						{levels.map((level) => {
							const benefits = tierBenefits[level.slug] ?? [];
							return (
								<article key={level.slug}>
									<p className="eyebrow">{level.shortName}</p>
									<h2 className="display">${level.price.toLocaleString()}+</h2>
									{benefits.map((benefit) => (
										<span key={benefit}>
											<Check size={17} />
											{benefit}
										</span>
									))}
									<Link className="button" href={`/product/${level.slug}`}>
										Become a sponsor
									</Link>
								</article>
							);
						})}
					</div>
				</div>
			</section>
			<section className="sponsor-proof">
				<div className="container">
					<div>
						<p className="eyebrow">Why sponsor</p>
						<h2 className="display">More than an event.</h2>
					</div>
					<p>
						Your support helps Veterans and Gold Star families find trusted relationships, new skills, confidence, and
						new opportunities for growth and purpose. It creates experiences that continue working long after the day
						outdoors ends.
					</p>
					<Link className="button orange" href="/contact">
						Build a custom partnership
					</Link>
				</div>
			</section>
			<section className="section sponsor-roll-section has-edge">
				<div className="container">
					<div className="sponsor-roll-head">
						<p className="eyebrow">With gratitude</p>
						<h2 className="display section-title">2026 Sponsors</h2>
					</div>
					<SponsorGlobe logos={sponsors2026} />
				</div>
			</section>
			<section className="sponsor-roll-2025">
				<div className="container">
					<div className="sponsor-roll-head">
						<p className="eyebrow">Previous</p>
						<h2 className="display">2025 Sponsors</h2>
					</div>
					<ul className="sponsor-row">
						{sponsorLogos.map((sponsor) => (
							<li key={sponsor.image} data-logo={sponsor.image.split("/").pop()?.replace(/\.\w+$/, "")}>
								<Image src={sponsor.image} alt={sponsor.name} width={180} height={100} />
							</li>
						))}
					</ul>
				</div>
			</section>
			<section className="section sponsor-events-section">
				<div className="container">
					<p className="eyebrow">2027 sponsorship opportunities</p>
					<h2 className="display section-title">Building opportunities for growth, connection, and purpose.</h2>
					<p className="prose sponsor-events-intro">
						{SITE_NAME} is growing with intention: creating quality outdoor experiences where Veterans and Gold Star
						families build relationships, confidence, skills, and renewed purpose. In 2027, support will help turn more
						moments in the outdoors into lasting connection and community.
					</p>
					<h3 className="sponsor-group-title">Signature sponsorship opportunities</h3>
					<SponsorOpportunities group="signature" />
					<h3 className="sponsor-group-title">Program partnership opportunities</h3>
					<SponsorOpportunities group="program" />
				</div>
			</section>
			<section className="section faq-section">
				<div className="container">
					<p className="eyebrow">Partnership questions</p>
					<h2 className="display section-title">Build support around real program needs.</h2>
					<div className="faq-grid">
						{sponsorFaqs.map((faq, index) => (
						<article key={faq.question}>
							<span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
							<h3>{faq.question}</h3>
							<p>{faq.answer}</p>
						</article>
					))}
					</div>
				</div>
			</section>
			<section className="giving-band">
				<div className="container">
					<div>
						<p className="eyebrow">Get involved today</p>
						<h2 className="display">Your support changes lives.</h2>
					</div>
					<p>
						Your support helps make carefully hosted outdoor experiences available to Veterans and Gold Star families.
						Choose a sponsorship level or contact the team to build a partnership around a specific need.
					</p>
					<Link className="button orange" href="/product/custom-sponsor">
						Become a sponsor
					</Link>
					<div className="giving-band-video">
						<iframe
							src="https://www.youtube-nocookie.com/embed/lDsib0mkSAM"
							title="Healing through Horses - Veteran's Outdoor Therapy"
							width="1280"
							height="720"
							loading="lazy"
							referrerPolicy="strict-origin-when-cross-origin"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							allowFullScreen
						/>
					</div>
				</div>
			</section>
		</>
	);
}
