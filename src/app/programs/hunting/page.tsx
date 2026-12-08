import { ArrowRight, Check, Compass, Users } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/site";
import { HeroCollage } from "@/components/hero-collage";
import { SectionEdge } from "@/components/section-edge";
import { getEvents, getPublishedTestimonials } from "@/lib/db";
import { ShareStory } from "@/components/share-story";
import { TestimonialCard, TestimonialGrid } from "@/components/testimonials";
import { pastEventOptions } from "@/lib/testimonial-submission";
import { imageFocusStyle } from "@/lib/data";

/**
 * Every page that reads the database regenerates on this interval. The admin's
 * save actions still call revalidatePath for an immediate refresh; this is the
 * floor, so a change made any other way — a direct edit, a seed correction —
 * appears without waiting for a deploy.
 */
export const revalidate = 3600;

export const metadata = pageMetadata({
	title: "Hunting Experiences for Veterans and Gold Star Family Members",
	description:
		"Learn how previously deployed Veterans and Gold Star family members can apply for turkey, antelope, and other hunting experiences with Veteran's Outdoor Therapy, hosted on private land across the country.",
	path: "/programs/hunting",
});

const faqs = [
	{
		question: "Who can apply?",
		answer:
			"Previously deployed Veterans apply through the Veteran application. A Gold Star family member, meaning the spouse, parent, child, or sibling of a service member who died, applies through the Gold Star application, as an individual rather than on behalf of a household. Each hunt has its own capacity, location, dates, licensing needs, and physical considerations, so the team looks for where each person fits.",
	},
	{
		question: "What does a hunt include?",
		answer:
			"Each hunt is built around its host and location, with field access, licensing, lodging, meals, and shared equipment arranged ahead of time. What the hunt carries varies by event, and the team confirms exactly what is included, and anything you are responsible for, before you travel.",
	},
	{
		question: "Do I need hunting experience or my own equipment?",
		answer:
			"Requirements differ by hunt. Use the application to share your experience, equipment access, licensing status, and support needs. The team and host can then explain preparation, local rules, and field safety, and whether the event is a good fit.",
	},
	{
		question: "Can I ask questions before applying?",
		answer:
			"Yes. Contact Veteran's Outdoor Therapy before you submit anything, to talk through participation, accessibility needs, and how your information is handled.",
	},
];

/** Hunts only, soonest first, with finished ones filling in behind the upcoming. */
/**
 * A few of the experiences we run, as examples of the kind of thing a Veteran
 * might be placed on. Nobody applies to a particular trip, so this is not an
 * availability list: hunts lead because this is the hunting page, and other
 * activities fill the row behind them.
 */
async function outdoorExperiences() {
	const published = (await getEvents()).filter((event) => event.published);
	const recent = [...published].sort((a, b) => b.endDate.localeCompare(a.endDate));
	const hunts = recent.filter((event) => /hunt/i.test(event.type));
	const rest = recent.filter((event) => !/hunt/i.test(event.type));
	// One card per experience: these repeat each year, and two editions of the
	// same trip side by side read as a duplicate.
	const seen = new Set<string>();
	return [...hunts, ...rest].filter((event) => !seen.has(event.title) && seen.add(event.title)).slice(0, 3);
}

export default async function HuntingPage() {
	const [experiences, testimonials, events] = await Promise.all([outdoorExperiences(), getPublishedTestimonials(), getEvents()]);
	// Short quotes only: these sit three across, so a long one would tower over its neighbors.
	const short = testimonials.filter((testimonial) => testimonial.quote.length <= 320);
	const voices = [
		...short.filter((testimonial) => /hunt/i.test(testimonial.category ?? "")),
		...short.filter((testimonial) => !/hunt/i.test(testimonial.category ?? "")),
	].slice(0, 3);
	return (
		<>
			<JsonLd data={[
				breadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Programs", path: "/programs" },
					{ name: "Hunting", path: "/programs/hunting" },
				]),
				faqSchema(faqs),
			]} />
			<section className="page-hero">
				<HeroCollage seed={6} />
				<div className="container">
					<Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Hunting" }]} />
					<p className="eyebrow">Purpose, preparation, and open country</p>
					<h1 className="display">Hunting experiences for Veterans and Gold Star family members.</h1>
					<p>
						Supported hunts bring previously deployed Veterans and Gold Star family members together with experienced
						hosts for ethical field experiences grounded in connection, conservation, and shared effort.
					</p>
				</div>
				<SectionEdge color="var(--paper)" variant="a" />
			</section>
			<section className="section has-edge">
				<div className="container value-grid">
					<div><Compass size={30} /><h2>A reason to work together</h2><p>Scouting, preparation, long days in the field, and meals at the end of them give a group something to do side by side.</p></div>
					<div><Users size={30} /><h2>Hosted around you</h2><p>The team talks through the experience, what you need in order to take part, and how to prepare, with you and with the host.</p></div>
					<div><Check size={30} /><h2>Settled before you travel</h2><p>Field access, licensing, lodging, and shared equipment are organized with the host and confirmed with you first.</p></div>
				</div>
				{voices.length > 0 && <SectionEdge color="#efece1" variant="b" />}
			</section>
			{voices.length > 0 && (
				<section className="voices-band has-edge">
					<div className="container">
						<div className="voices-head">
							<p className="eyebrow">In their words</p>
							<h2 className="display section-title">What they took from the field.</h2>
						</div>
						<TestimonialGrid>
							{voices.map((testimonial) => (
								<TestimonialCard key={testimonial.slug} testimonial={testimonial} />
							))}
						</TestimonialGrid>
						<div className="flex flex-wrap items-center gap-x-8 gap-y-4">
							<Link className="text-link" href="/testimonials">Read more testimonials <ArrowRight size={17} /></Link>
							<ShareStory events={pastEventOptions(events)} className="text-link cursor-pointer" />
						</div>
					</div>
					<SectionEdge color="#e4e6df" variant="a" />
				</section>
			)}
			<section className="section faq-section">
				<div className="container">
					<p className="eyebrow">Hunting questions</p>
					<h2 className="display section-title">Prepare for the right experience.</h2>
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
						<Link className="button orange" href="/veteran-application">Apply as a Veteran</Link>
						<Link className="button" href="/gold-star-family-application">Apply as a Gold Star family member</Link>
						<Link className="text-link" href="/events">View upcoming hunts</Link>
						<Link className="text-link" href="/contact">Contact the team</Link>
						<Link className="text-link" href="/fundraising-application">Offer land or expertise</Link>
						<Link className="text-link" href="/field-stories">Read recent hunt recaps</Link>
					</div>
				</div>
			</section>
			{experiences.length > 0 && (
				<section className="section has-edge">
					<SectionEdge color="var(--paper)" variant="b" above />
					<div className="container">
						<p className="eyebrow">What these trips look like</p>
						<h2 className="display section-title">A few of our experiences.</h2>
						<div className="past-events-grid">
							{experiences.map((event) => (
								<article key={event.slug}>
									<div className="past-event-image" style={imageFocusStyle(event)}>
										<Image src={event.image} alt={event.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
									</div>
									<p className="eyebrow">{event.type}</p>
									<h3 className="display">{event.title}</h3>
									<strong>{event.date}{event.location ? ` | ${event.location}` : ""}</strong>
									<p>{event.summary}</p>
									<div className="card-actions">
										<Link className="text-link" href={`/events/${event.slug}`}>
											View event details <ArrowRight size={17} />
										</Link>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>
			)}
		</>
	);
}
