"use client";

import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const uploads = "/wp-content/uploads";

type Opportunity = {
	title: string;
	/** What the partnership costs, from the 2027 sponsor flyer. */
	/** Shown on program partnerships only; a signature experience's total cost is not public. */
	price?: string;
	/** The month the trip runs, zero-based, where it repeats on a known month. */
	month?: number;
	monthLabel?: string;
	image: string;
	copy: string;
	recapHref?: string;
	recapLabel?: string;
};

/** Signature experiences, from the 2027 sponsor flyer. */
const signatureOpportunities: Opportunity[] = [
	{
		title: "Annual Benefit Dinner",
		month: 2,
		monthLabel: "March",
		image: `${uploads}/2026/09/wilderness-to-wellness/dinner-03.jpg`,
		copy: "Underwrites food and beverage for the primary fundraising event, which generates support for programs throughout the entire year.",
		recapHref: "/field-stories/wilderness-to-wellness-benefit-dinner-2026",
		recapLabel: "See last year's dinner",
	},
	{
		title: "Colorado Horseback Adventure",
		month: 6,
		monthLabel: "July",
		image: `${uploads}/2026/09/horseback/horseback-01.jpg`,
		copy: "A multi-day horseback riding experience: participant travel, lodging, and meals, horse expenses and equipment, and program activities.",
		recapHref: "/field-stories/coulter-lake-female-veteran-horseback-adventure-2026",
		recapLabel: "See last year's trip",
	},
	{
		title: "South Dakota Archery Antelope Hunt",
		month: 8,
		monthLabel: "September",
		image: `${uploads}/2025/09/photo-130.jpg`,
		copy: "An archery hunting experience: participant travel, lodging, and meals, out-of-state licenses and tags, transportation, and participant support.",
		recapHref: "/events/rocky-point-archery-antelope-hunt-2026",
		recapLabel: "See last year's hunt",
	},
	{
		title: "POW / Gold Star Peak Expedition",
		image: `${uploads}/2025/09/photo-055.jpg`,
		copy: "Participant travel, lodging, and meals, safety equipment, and expedition expenses for Veterans and Gold Star families.",
	},
];

/** Program partnerships, from the 2027 sponsor flyer, and the recurring events it does not price. */
const programOpportunities: Opportunity[] = [
	{
		title: "White River Arkansas Trout Experience",
		price: "$4,000",
		month: 7,
		monthLabel: "August",
		image: `${uploads}/2026/09/fishing/fishing-04.jpg`,
		copy: "Days on Arkansas's White River learning to fly fish for trout.",
		recapHref: "/field-stories/white-river-fly-fishing-2026",
		recapLabel: "See last year's trip",
	},
	{
		title: "Missouri Turkey Hunt",
		price: "$3,000–$4,000",
		month: 3,
		monthLabel: "April",
		image: `${uploads}/2026/09/mo-turkey/underway-02.jpg`,
		copy: "A spring turkey hunt in the Missouri woods.",
		recapHref: "/field-stories/missouri-turkey-hunt-2026",
		recapLabel: "See last year's hunt",
	},
	{
		title: "Flint Hills Kansas Turkey Hunt",
		price: "$3,000–$4,000",
		month: 4,
		monthLabel: "May",
		image: `${uploads}/2026/09/flint-hills/recap-04.jpg`,
		copy: "A spring turkey hunt in the Kansas Flint Hills.",
		recapHref: "/field-stories/flint-hills-kansas-turkey-hunt-2026",
		recapLabel: "See last year's hunt",
	},
	{
		title: "Missouri Paddlefish Snagging",
		price: "Custom sponsorship",
		month: 2,
		monthLabel: "March",
		image: `${uploads}/2025/09/photo-023.jpg`,
		copy: "Boats, lodging, meals, equipment, and time on the water for a spring paddlefish trip at Osceola, Missouri.",
		recapHref: "/field-stories/missouri-paddlefish-snagging-2026",
		recapLabel: "See last year's trip",
	},
	{
		title: "Archery Development Program",
		price: "Custom sponsorship",
		image: `${uploads}/2025/09/photo-099.jpg`,
		copy: "Archery and outdoor recreation pathways for Veterans and Gold Star families.",
	},
	{
		title: "Equine Development Program",
		price: "Custom sponsorship",
		image: `${uploads}/2025/09/photo-074.jpg`,
		copy: "Horseback riding and horsemanship for Veterans and Gold Star families.",
	},
	{
		title: "Community Building & Mentorship",
		price: "Custom sponsorship",
		image: `${uploads}/2025/09/photo-122.jpg`,
		copy: "More volunteers and mentors, and stronger support networks for participants.",
	},
	{
		title: "Veteran's Outdoor Therapy Poker Run",
		price: "Custom sponsorship",
		month: 5,
		monthLabel: "June",
		image: `${uploads}/events/poker-run.webp`,
		copy: "Put your organization behind the annual community ride that raises awareness and funding for outdoor programs.",
		recapHref: "/field-stories/second-annual-poker-run-2026",
		recapLabel: "See last year's ride",
	},
];

function nextCycle(month: number | undefined, monthLabel: string | undefined, now: Date | null) {
	if (month === undefined) return null;
	if (!now) return `Annual ${monthLabel} cycle`;
	const year = now.getMonth() > month ? now.getFullYear() + 1 : now.getFullYear();
	return `Next cycle: ${monthLabel} ${year}`;
}

export function SponsorOpportunities({ group }: { group: "signature" | "program" }) {
	const opportunities = group === "signature" ? signatureOpportunities : programOpportunities;
	const [currentDate, setCurrentDate] = useState<Date | null>(null);

	useEffect(() => {
		let timeout: ReturnType<typeof setTimeout>;
		const updateAtNextMonth = () => {
			const now = new Date();
			setCurrentDate(now);
			const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
			const delay = Math.min(nextMonth.getTime() - now.getTime(), 2_147_000_000);
			timeout = setTimeout(updateAtNextMonth, delay);
		};
		updateAtNextMonth();
		return () => clearTimeout(timeout);
	}, []);

	return (
		<div className="sponsor-events">
			{opportunities.map((opportunity) => (
				<article key={opportunity.title}>
					<div className="sponsor-event-image">
						<Image src={opportunity.image} alt={`${opportunity.title} sponsorship opportunity`} fill sizes="(max-width: 800px) 100vw, 33vw" />
					</div>
					{/* With no price, the cycle takes the price's place as the eyebrow. */}
					{opportunity.price && <span>{opportunity.price}</span>}
					{opportunity.month !== undefined &&
						(opportunity.price ? (
							<small>{nextCycle(opportunity.month, opportunity.monthLabel, currentDate)}</small>
						) : (
							<span>{nextCycle(opportunity.month, opportunity.monthLabel, currentDate)}</span>
						))}
					<h3 className="display">{opportunity.title}</h3>
					<p>{opportunity.copy}</p>
					<div className="card-actions">
						<Link className="text-link" href="/contact">
							Sponsor this cause <ArrowRight size={17} />
						</Link>
						{opportunity.recapHref &&
							(opportunity.recapHref.startsWith("http") ? (
								<a className="text-link" href={opportunity.recapHref} target="_blank" rel="noreferrer">
									{opportunity.recapLabel} <ArrowRight size={17} />
								</a>
							) : (
								<Link className="text-link" href={opportunity.recapHref}>
									{opportunity.recapLabel} <ArrowRight size={17} />
								</Link>
							))}
					</div>
				</article>
			))}
		</div>
	);
}