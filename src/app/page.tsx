import { ArrowRight, Compass, Handshake, HandHeart, Mountains, Quotes, TrendUp, UsersThree } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { MissionFilm } from "@/components/mission-film";
import { SectionEdge } from "@/components/section-edge";
import { ProductCard } from "@/components/product-card";
import { contributionCopy, imageFocusStyle } from "@/lib/data";
import { getEvents, getProducts } from "@/lib/db";
import { pageMetadata, SITE_NAME } from "@/lib/site";
import { sponsors2026 } from "@/lib/sponsors";
import { SponsorRibbon } from "@/components/sponsor-ribbon";

/**
 * Every page that reads the database regenerates on this interval. The admin's
 * save actions still call revalidatePath for an immediate refresh; this is the
 * floor, so a change made any other way — a direct edit, a seed correction —
 * appears without waiting for a deploy.
 */
export const revalidate = 3600;

export const metadata = pageMetadata({
	title: "Veteran's Outdoor Therapy | Outdoor Experiences for Veterans and Gold Star Families",
	description: "Veteran's Outdoor Therapy creates hunting, fishing, horseback riding, hiking, and camping experiences for previously deployed Veterans and Gold Star families, built around healing and camaraderie outdoors.",
	path: "/",
});

export default async function Home() {
	const [products, events] = await Promise.all([getProducts(), getEvents()]);
	const merchandise = products.filter((item) => item.category === "Merchandise" && item.featured);
	const today = new Date().toISOString().slice(0, 10);
	// Events ticked "Feature on home page" lead; then whatever is next on the calendar,
	// including TBA placeholders, so this fills itself as events are added.
	const upcomingEvents = events
		.filter((event) => event.published && !event.over && event.endDate >= today)
		.sort((a, b) => Number(b.featured) - Number(a.featured) || a.startDate.localeCompare(b.startDate) || a.sortOrder - b.sortOrder)
		.slice(0, 3);
	// Every 2027 trip on the calendar. None has dates yet, so they run in calendar order.
	const season2027 = events
		.filter((event) => event.published && !event.over && event.template === "adventure" && event.startDate.startsWith("2027"))
		.sort((a, b) => a.startDate.localeCompare(b.startDate) || a.sortOrder - b.sortOrder);
	return (
		<>
			<section className="hero has-edge">
				<div className="hero-shade" />
				<div className="container hero-content">
					<p className="eyebrow">Previously deployed Veterans · Gold Star families</p>
					<h1 className="display">Honoring Our Nation&apos;s Heroes with outdoor experiences</h1>
					<p>
						Hiking, horseback riding, fishing, and hunting — a blend of physical activity, camaraderie, and emotional
						healing for Soldiers who have been deployed, and for Gold Star families.
					</p>
					<div className="hero-actions">
						<Link className="button orange" href="/application">
							Find your adventure <ArrowRight size={18} />
						</Link>
						<Link className="button hero-secondary" href="/donate">
							Fund an experience
						</Link>
					</div>
				</div>
				<SectionEdge color="#efece1" />
			</section>
			<section className="mission-band">
				<div className="container mission-grid">
					<div className="mission-heading">
						<p className="eyebrow">Our mission</p>
						<h2 className="display">Service deserves more than thanks.</h2>
					</div>
					<div className="mission-copy">
						<p>
							At {SITE_NAME}, we provide fully paid for Outdoor Adventures for America&apos;s heroes in a way to{" "}
							<strong>honor the service of those who have faced combat</strong> and, in some cases, incurred the wounds of
							War (We also serve <strong>Gold Star families</strong> and children). These outdoor experiences offer a unique
							combination of physical activity, camaraderie, and emotional healing, allowing participants to reconnect with
							nature and themselves. Engaging in activities such as{" "}
							<strong>hiking, fishing, hunting, and equine therapy</strong> not only serves as a refreshing escape from daily
							life but also creates opportunities for reflection and bonding with fellow Veterans who share similar
							experiences and challenges.
						</p>
						<p>
							These adventures can{" "}
							<strong>
								greatly reduce stress, enhance mental well-being, and cultivate a sense of community and resilience
							</strong>
							, ultimately aiding in the transition to civilian life. By focusing on the well-being of our nation&apos;s
							heroes, we recognize their sacrifices and contribute positively to their healing and personal growth journey.
						</p>
					</div>
				</div>
			</section>
			{season2027.length > 0 && (
				<section className="season-band has-edge" id="season-2027" aria-labelledby="season-2027-title">
					<SectionEdge color="#efece1" variant="a" flip />
					<SectionEdge color="#e4e6df" variant="b" />
					<div className="container">
						<div className="season-head">
							<div>
								<p className="eyebrow">Just announced</p>
								<h2 className="display section-title" id="season-2027-title">The 2027 season.</h2>
							</div>
							<div>
								<p>Dates are still being set. Apply now, and the team will find where you fit.</p>
								<div className="hero-actions">
									<Link className="button orange" href="/application">
										Apply for 2027 <ArrowRight size={18} />
									</Link>
									<Link className="text-link" href="/sponsorships">
										Sponsor a 2027 trip <ArrowRight size={17} />
									</Link>
								</div>
							</div>
						</div>
						<div className="season-grid">
							{season2027.map((event) => (
								<Link className="season-card" href={`/events/${event.slug}`} key={event.slug}>
									<span className="season-image" style={imageFocusStyle(event)}>
										<Image src={event.image} alt={`Images from ${event.title}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
									</span>
									<span className="season-copy">
										<small>{event.location}</small>
										<strong className="display">{event.title}</strong>
										<span>{event.date}</span>
									</span>
								</Link>
							))}
						</div>
					</div>
				</section>
			)}
			<MissionFilm />
			<section className="section">
				<div className="container">
					<p className="eyebrow">In the field</p>
					<h2 className="display section-title">The next trail starts here.</h2>
					<div className="event-strip">
						{upcomingEvents.map((event, index) => (
							<Link className="event-card" href={`/events/${event.slug}`} key={event.slug} style={imageFocusStyle(event)}>
								<Image src={event.image} alt={`${event.type} at ${event.location}`} fill sizes="(max-width: 700px) 100vw, 33vw" />
								<div className="event-number">0{index + 1}</div>
								<div className="event-copy">
									<span>{event.date}</span>
									<h3 className="display">{event.title}</h3>
									<p>{event.type}</p>
								</div>
							</Link>
						))}
					</div>
					<div className="link-row">
						<div className="link-row-actions">
							<Link className="button secondary" href="/events">View all adventures</Link>
							<Link className="button secondary" href="/field-stories">Read stories from the field</Link>
						</div>
					</div>
				</div>
			</section>
			<section className="sponsor-badge-band" aria-labelledby="homepage-sponsors-title">
				<div className="container">
					<div className="sponsor-badge-heading">
						<h2 id="homepage-sponsors-title">Partners in the mission</h2>
						<Link className="text-link" href="/sponsorships">
							Partner with us <ArrowRight size={17} />
						</Link>
					</div>
					<SponsorRibbon logos={sponsors2026} />
				</div>
			</section>
			<section className="impact">
				<div className="container impact-grid">
					<div>
						<p className="eyebrow">Real outcomes</p>
						<h2 className="display section-title">Building more than events.</h2>
						<p className="prose">The event may bring people together. The impact often happens afterward.</p>
					</div>
					<div className="impact-points">
						<div>
							<Handshake size={30} />
							<h3>Connection</h3>
							<p>
								Participants who arrived as strangers left with trusted friendships and support networks that continued
								long after the event concluded.
							</p>
						</div>
						<div>
							<Mountains size={30} />
							<h3>Growth</h3>
							<p>
								Many participants challenged themselves through new outdoor experiences, learning skills they had never
								attempted before and gaining confidence through achievement.
							</p>
						</div>
						<div>
							<UsersThree size={30} />
							<h3>Community</h3>
							<p>
								Veterans and Gold Star family members connected with others who understood service, sacrifice, loss,
								and transition.
							</p>
						</div>
						<div>
							<Compass size={30} />
							<h3>Purpose</h3>
							<p>
								Participants discovered new opportunities to reconnect with interests, relationships, outdoor
								recreation, volunteerism, and personal growth.
							</p>
						</div>
						<div>
							<TrendUp size={30} />
							<h3>Momentum beyond the event</h3>
							<p>
								The impact of VOT is not measured solely by attendance. Several participants have continued their
								involvement by volunteering, mentoring, supporting events, connecting participants to new resources,
								and helping expand the mission. Others found value through the friendships, confidence, and outdoor
								activities they continued pursuing after returning home. Both outcomes represent success.
							</p>
						</div>
						<div>
							<HandHeart size={30} />
							<h3>Growing support</h3>
							<p>
								The relationships built through VOT have led to expanded partnerships and community recognition,
								including support from veteran service organizations, community partners, volunteers, and outdoor
								recreation advocates who believe in the mission of helping Veterans and Gold Star families reconnect
								with purpose and community.
							</p>
						</div>
					</div>
				</div>
			</section>
			<section className="section field-film has-edge" aria-labelledby="field-film-title">
				<SectionEdge color="#dedfd6" variant="a" flip />
				<SectionEdge color="#f5f2e8" variant="b" />
				<div className="container">
					<div className="field-film-heading">
						<div>
							<p className="eyebrow">New from the field</p>
							<h2 className="display section-title" id="field-film-title">Healing through horses.</h2>
						</div>
						<div className="field-film-intro">
							<p>
								See how time with horses, trusted hosts, and fellow Veterans creates room for connection beyond
								the noise of everyday life.
							</p>
							<div className="field-film-actions">
								<Link className="button orange" href="/programs">Explore our programs</Link>
								<Link className="text-link" href="/sponsorships">
									Help fund the mission <ArrowRight size={17} />
								</Link>
							</div>
						</div>
					</div>
					<div className="field-film-video">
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
			<section className="section">
				<div className="container">
					<p className="eyebrow">Mission gear</p>
					<h2 className="display section-title">Wear your support.</h2>
					<p className="prose">Every order is a donation: it pays for lodging, meals, and gear in the field.</p>
					<div className="product-grid">
						{merchandise.map((product) => (
							<ProductCard key={product.slug} product={product} />
						))}
					</div>
				</div>
			</section>
			<section className="contribution">
				<div className="container contribution-grid">
					<div>
						<p className="eyebrow">Every contribution makes a difference</p>
						<h2 className="display section-title">Show our Veterans they are never alone.</h2>
					</div>
					<div>
						<p>{contributionCopy}</p>
						<div className="hero-actions">
							<Link className="button orange" href="/donate">
								Donate now
							</Link>
							<Link className="text-link" href="/sponsorships">
								Explore sponsorships <ArrowRight size={17} />
							</Link>
						</div>
					</div>
				</div>
			</section>
			<section className="quote has-edge">
				<SectionEdge color="#d4d9ce" variant="b" flip />
				<div className="container">
					<figure className="m-0 mx-auto max-w-4xl text-center">
						<Quotes size={48} weight="fill" className="mx-auto rotate-180 text-(--orange)" aria-hidden="true" />
						<blockquote className="m-0 mt-8 flex flex-col gap-5 text-xl leading-8 font-semibold text-white sm:text-2xl sm:leading-10">
							<p className="m-0">
								This event meant the world to me! It gave me hope again in America and our country. It made me realize
								that I am not alone and there are other members who have been through what I have.
							</p>
							<p className="m-0">
								The community involved in this event was the best. They lifted my spirits so much! It was emotional for me
								and very much needed.
							</p>
						</blockquote>
						<figcaption className="mt-10 flex items-center justify-center gap-x-4">
							<span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-(--orange) text-lg font-semibold text-white ring-4 ring-white/15">
								D
							</span>
							<span className="text-left">
								<span className="block font-semibold text-white">Derek</span>
								<span className="block text-sm text-white/75">Army · Purple Heart Recipient</span>
							</span>
						</figcaption>
					</figure>
				</div>
			</section>
		</>
	);
}
