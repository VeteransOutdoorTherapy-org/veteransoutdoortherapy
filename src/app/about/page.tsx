import Image from "next/image";
import Link from "next/link";
import { MissionFilm } from "@/components/mission-film";
import { missionLong } from "@/lib/data";
import { breadcrumbSchema, pageMetadata } from "@/lib/site";
import { HeroCollage } from "@/components/hero-collage";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SectionEdge } from "@/components/section-edge";

const connection = [
	"Veterans find others who understand",
	"Gold Star families build new connections",
	"Strangers become lifelong friends",
	"Support networks are built",
	"Purpose is rediscovered",
];

const pathway = [
	{ stage: "Crawl", word: "Connect", points: ["Explore new experiences", "Learn foundational skills", "Build relationships"] },
	{ stage: "Walk", word: "Grow", points: ["Develop confidence", "Strengthen skills", "Deepen connections"] },
	{ stage: "Run", word: "Challenge", points: ["Pursue greater adventures", "Discover new abilities", "Achieve personal goals"] },
	{
		stage: "Lead",
		word: "Thrive",
		points: ["Volunteer", "Mentor", "Support others"],
		note: "For those who choose to continue giving back through service.",
	},
];

export const metadata = pageMetadata({
	title: "About Veteran's Outdoor Therapy",
	description: "Meet the 501(c)(3) nonprofit founded by Purple Heart recipient Crystal Masek, creating outdoor experiences where Veterans and Gold Star families connect, grow, heal, and thrive.",
	path: "/about",
});
export default function AboutPage() {
	return (
		<>
			<JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
			<section className="page-hero">
				<HeroCollage seed={1} />
				<div className="container">
					<Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "About" }]} />
					<p className="eyebrow">Veterans helping support one another</p>
					<h1 className="display">Redefining purpose through connection, growth, challenge, and community.</h1>
				</div>
				<SectionEdge color="var(--paper)" variant="a" />
			</section>
			<section className="section">
				<div className="container story-grid">
					<div>
						<p className="eyebrow">Our mission</p>
						<h2 className="display section-title">Honor in motion.</h2>
						<p className="prose">{missionLong}</p>
						<div className="hero-actions">
							<Link className="button orange" href="/application">
								Take the next step
							</Link>
							<Link className="text-link" href="/programs">Explore outdoor programs</Link>
						</div>
					</div>
					<div className="story-image">
						<Image
							src="/wp-content/uploads/2026/09/snagging/campfire-01.jpg"
							alt="Veterans gathering outdoors"
							fill
							sizes="(max-width: 800px) 100vw, 50vw"
						/>
					</div>
				</div>
			</section>
			<section className="section founder-section" aria-labelledby="founder-title">
				<div className="container story-grid">
					<div className="story-image">
						<Image
							src="/wp-content/uploads/2025/09/photo-100.jpg"
							alt="Images from the 2025 Antelope Hunt"
							fill
							sizes="(max-width: 800px) 100vw, 50vw"
						/>
					</div>
					<div className="prose founder-story">
						<p className="eyebrow">Why Veteran&apos;s Outdoor Therapy exists</p>
						<h2 className="display section-title" id="founder-title">A founder&apos;s story.</h2>
						<p>
							As a Purple Heart recipient injured during the Iraq War, I returned home carrying experiences I struggled
							to talk about for many years. Eventually, another Veteran invited me on an antelope hunt. That experience
							changed my life.
						</p>
						<p>
							What I discovered was more than a new hobby. I found peace. Time spent outdoors became a form of therapy
							that helped me reconnect with myself and continue moving forward.
						</p>
						<p>
							Years later, I attended an all-female Veteran event where I met a Gold Star mother who had lost her son in
							Afghanistan at just nineteen years old. We became immediate friends. Today, we still check on one another
							during difficult holidays, anniversaries, and the moments when support matters most.
						</p>
						<p>That friendship is one of the greatest examples of why Veteran&apos;s Outdoor Therapy exists.</p>
						<p className="founder-byline">
							<strong>Crystal Masek</strong>
							<span>Purple Heart Recipient · Founder</span>
						</p>
					</div>
				</div>
			</section>
			<MissionFilm />
			<section className="compass-ribbon has-edge">
				<SectionEdge color="#e4e6df" variant="a" flip />
				<div className="container">
					<p className="eyebrow">The power of connection</p>
					<p className="compass-lede">
						The fishing trip, horseback ride, hike, archery event, or hunting experience may be what initially brings
						people together, but the true impact often happens afterward. Individuals discover they are not alone, and
						people gain trusted friends who continue walking beside them long after the event has ended.
					</p>
					<ul>
						{connection.map((point) => (
							<li key={point}>{point}</li>
						))}
					</ul>
				</div>
				<SectionEdge color="var(--paper)" variant="b" />
			</section>
			<section className="section" aria-labelledby="pathway-title">
				<div className="container">
					<p className="eyebrow">Crawl · Walk · Run · Lead</p>
					<h2 className="display section-title" id="pathway-title">A pathway to connection, growth, and purpose.</h2>
					<p className="prose">
						Not every journey looks the same. Our role is to provide pathways for Veterans and Gold Star families to
						connect, grow, heal, and discover purpose through outdoor experiences and community.
					</p>
					<div className="value-grid pathway-grid">
						{pathway.map(({ stage, word, points, note }) => (
							<div key={stage}>
								<p className="eyebrow">{stage}</p>
								<h3>{word}</h3>
								<ul>
									{points.map((point) => (
										<li key={point}>{point}</li>
									))}
								</ul>
								{note && <p className="pathway-note">{note}</p>}
							</div>
						))}
					</div>
					<p className="prose pathway-programs">
						One mission, with pathways through archery and the outdoors, horseback riding, fishing, hiking and
						expeditions, and mentorship and service.
					</p>
				</div>
			</section>
			<section className="section mission-film">
				<div className="container healing-grid">
					<div>
						<p className="eyebrow">New from the field</p>
						<h2 className="display section-title">Healing through horses.</h2>
						<p className="prose">
							See how time with horses, trusted hosts, and fellow Veterans creates room for connection beyond
							the noise of everyday life.
						</p>
					</div>
					<div className="healing-video">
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
