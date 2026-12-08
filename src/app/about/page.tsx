import { Fish, Horse, Mountains, Target } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { MissionFilm } from "@/components/mission-film";
import { missionLong } from "@/lib/data";
import { breadcrumbSchema, pageMetadata, SITE_NAME } from "@/lib/site";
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

/** How one activity can grow, a step for each stage. */
const paths = [
	{ icon: Target, activity: "Archery", steps: ["Fundamentals", "TAC / 3D shoots", "Hunts", "Mentor"] },
	{ icon: Horse, activity: "Horseback riding", steps: ["Horsemanship", "Trail riding", "Extended adventures", "Support others"] },
	{ icon: Fish, activity: "Fishing", steps: ["Learn techniques", "Guided trips", "Advanced adventures", "Mentor"] },
	{ icon: Mountains, activity: "Hiking and expeditions", steps: ["Local hikes", "Weekend adventures", "Major expeditions", "Encourage others"] },
];

const impact = [
	"Veterans developing new skills and confidence",
	"Participants returning for future experiences",
	"Lasting friendships formed between participants",
	"Gold Star families building meaningful connections",
	"Veterans discovering new ways to connect, heal, grow, and thrive",
	"Participants choosing to volunteer, mentor, and support others",
];

export const metadata = pageMetadata({
	title: "About Veteran's Outdoor Therapy",
	description: "Meet the 501(c)(3) nonprofit creating outdoor experiences where Veterans and Gold Star families connect, grow, heal, and thrive.",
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
						<h2 className="display section-title">Connect, heal, grow, and thrive.</h2>
						<p className="about-lead">
							{SITE_NAME} provides opportunities for Veterans and Gold Star families to redefine purpose and discover new
							ways to connect, heal, grow, and thrive.
						</p>
						{missionLong.split("\n\n").map((paragraph) => (
							<p className="prose" key={paragraph.slice(0, 24)}>{paragraph}</p>
						))}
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
							alt="Images from the 2026 Paddlefish Snagging Trip"
							fill
							sizes="(max-width: 800px) 100vw, 50vw"
						/>
					</div>
				</div>
			</section>
			<section className="section about-impact" aria-labelledby="impact-title">
				<div className="container story-grid">
					<div className="story-image">
						<Image
							src="/wp-content/uploads/2025/09/photo-053.jpg"
							alt="Images from the 2025 Gold Star Peak Hike"
							fill
							sizes="(max-width: 800px) 100vw, 50vw"
						/>
					</div>
					<div>
						<p className="eyebrow">Impact and outcomes</p>
						<h2 className="display section-title" id="impact-title">What impact looks like.</h2>
						<ul className="impact-list">
							{impact.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
						<h3 className="about-subhead">How we measure success</h3>
						<p className="prose">
							We measure success not only by the number of participants we serve, but by the confidence, connection,
							community, growth, and purpose they discover. Some become volunteers and leaders. Others simply find a
							healthy outlet that helps them thrive. Both outcomes are successes.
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
						people together, but the true impact often happens afterward.
					</p>
					<p className="compass-lede">
						Individuals discover they are not alone, and people gain trusted friends who continue walking beside them
						long after the event has ended.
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
						Not every journey looks the same. Some participants find peace through horses, archery, fishing, hiking,
						meaningful relationships, or simply time spent outdoors. We focus on creating pathways that help people
						continue moving forward.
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
					<div className="pathway-activities">
						<h3 className="display pathway-activities-title">What a pathway can look like.</h3>
						<p className="about-lead">The activity is not the destination; growth, connection, and purpose are the goal.</p>
						<div className="pathway-paths">
							{paths.map(({ icon: Icon, activity, steps }) => (
								<div className="pathway-path" key={activity}>
									<Icon size={30} />
									<h4>{activity}</h4>
									<ol>
										{steps.map((step, index) => (
											<li key={step}>
												<span>{pathway[index].stage}</span>
												{step}
											</li>
										))}
									</ol>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>
			<section className="section has-edge">
				<div className="container healing-grid">
					<div>
						<p className="eyebrow">New from the field</p>
						<h2 className="display section-title">Healing through horses.</h2>
						<p className="prose">
							See how time with horses, trusted hosts, and fellow Veterans creates room for connection beyond the noise
							of everyday life.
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
				<SectionEdge color="#e4e6df" variant="a" />
			</section>
			<section className="giving-band light event-cta-band">
				<div className="container">
					<h2 className="display">One mission. Multiple opportunities for growth and connection.</h2>
					<div className="hero-actions">
						<Link className="button orange" href="/application">
							Find your adventure
						</Link>
						<Link className="button secondary" href="/sponsorships">
							Sponsor a trip
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
