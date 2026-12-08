import { Binoculars, Fish, Horse, Mountains } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { MissionFilm } from "@/components/mission-film";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/site";
import { HeroCollage } from "@/components/hero-collage";
import { SectionEdge } from "@/components/section-edge";

export const metadata = pageMetadata({
	title: "Outdoor Programs for Veterans and Gold Star Families",
	description:
		"Explore hunting, fishing, horseback riding, hiking, camping, and conservation experiences for previously deployed Veterans and Gold Star families, hosted across the country.",
	path: "/programs",
});

const programs = [
	{
		icon: Fish,
		title: "Fishing",
		copy: "Time on the water creates a steady setting for conversation, reflection, and connection with others who understand military service and loss.",
		href: "/field-stories/white-river-fly-fishing-2026",
	},
	{
		icon: Binoculars,
		title: "Hunting",
		copy: "Supported turkey, antelope, and other ethical hunting experiences combine skilled hosts, shared purpose, conservation, and time in the field.",
		href: "/field-stories/missouri-turkey-hunt-2026",
	},
	{
		icon: Horse,
		title: "Horseback riding",
		copy: "Trails and ranch experiences offer movement, new perspective, and unhurried time with a community built around mutual respect.",
		href: "/field-stories/coulter-lake-female-veteran-horseback-adventure-2026",
	},
	{
		icon: Mountains,
		title: "Hiking and expeditions",
		copy: "Mountain hikes in Alaska bring Veterans and Gold Star family members together on the trail, honoring service and sacrifice.",
		href: "/events/alaska-pow-mountain-hike-2027",
	},
];

const faqs = [
	{
		question: "Who can apply for an outdoor program?",
		answer:
			"Veteran's Outdoor Therapy invites previously deployed Veterans and Gold Star family members to apply. The team reviews applications for each experience and follows up about eligibility, availability, and fit.",
	},
	{
		question: "What is arranged for selected participants?",
		answer:
			"Each experience is organized end to end, with hosts, field access, licensing, lodging, and meals arranged in advance. What the program carries varies by event, and the team confirms the specifics, including anything a participant is responsible for, before the trip.",
	},
	{
		question: "Do applicants need outdoor experience?",
		answer:
			"Experience requirements vary by activity. Applicants can describe their background, accessibility needs, and questions in the application so the team can discuss the right opportunity and preparation.",
	},
	{
		question: "Can an outfitter, landowner, guide, or volunteer help?",
		answer:
			"Yes. Hosts and volunteers can offer land access, outdoor expertise, equipment, event support, transportation, or fundraising help. The involvement application is the best place to begin the conversation.",
	},
];

export default function ProgramsPage() {
	return (
		<>
			<JsonLd data={[breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Programs", path: "/programs" }]), faqSchema(faqs)]} />
			<section className="page-hero">
				<HeroCollage seed={5} />
				<div className="container">
					<Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Programs" }]} />
					<p className="eyebrow">Time in the field, together</p>
					<h1 className="display">Outdoor programs shaped around connection and the field.</h1>
					<p>
						Hunting, fishing, horseback riding, hiking, camping, and conservation, hosted across the country by people who give
						their own ground and their own time.
					</p>
				</div>
				<SectionEdge color="var(--paper)" variant="b" />
			</section>
			<section className="section">
				<div className="container program-grid">
					{programs.map(({ icon: Icon, title, copy, href }) => (
						<article key={title}>
							<Icon size={34} weight="duotone" />
							<h2 className="display">{title}</h2>
							<p>{copy}</p>
							{href && (
								<Link className="text-link" href={href}>
									Explore {title.toLowerCase()}
								</Link>
							)}
						</article>
					))}
				</div>
			</section>
			<MissionFilm dark above="var(--paper)" below="#e4e6df" />
			<section className="section faq-section">
				<div className="container">
					<p className="eyebrow">Program questions</p>
					<h2 className="display section-title">What to know before applying.</h2>
					<div className="faq-grid">
						{faqs.map((faq, index) => (
							<article key={faq.question}>
								<span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
								<h3>{faq.question}</h3>
								<p>{faq.answer}</p>
							</article>
						))}
					</div>
					<div className="hero-actions">
						<Link className="button orange" href="/application">Choose an application</Link>
						<Link className="text-link" href="/events">View upcoming experiences</Link>
					</div>
				</div>
			</section>
		</>
	);
}
