/** A size a product comes in. `stock` null means the size is stocked but not counted. */
export type ProductSize = { size: string; stock: number | null };

export type Product = {
	slug: string;
	name: string;
	shortName: string;
	price: number;
	category: string;
	description: string;
	image: string;
	imagePosition?: ImagePosition;
	imagePositionMobile?: ImagePosition;
	gallery: string[];
	sizes?: ProductSize[];
	stock?: number;
	featured?: boolean;
};

/** Accepts either the legacy ["S","M"] shape or the current one, so old rows keep working. */
export function normalizeSizes(value: unknown): ProductSize[] | undefined {
	if (!Array.isArray(value) || !value.length) return undefined;
	const sizes = value
		.map((entry) => {
			if (typeof entry === "string") return { size: entry.trim(), stock: null };
			if (entry && typeof entry === "object") {
				const size = String((entry as { size?: unknown }).size ?? "").trim();
				const rawStock = (entry as { stock?: unknown }).stock;
				const stock = rawStock == null || rawStock === "" ? null : Number(rawStock);
				return { size, stock: stock == null || Number.isNaN(stock) ? null : Math.max(0, Math.trunc(stock)) };
			}
			return { size: "", stock: null };
		})
		.filter((entry) => entry.size.length > 0);
	return sizes.length ? sizes : undefined;
}

/** True when the size can still be bought: either uncounted, or counted with enough left. */
export function sizeInStock(size: ProductSize, quantity = 1) {
	return size.stock == null || size.stock >= quantity;
}

export function productInStock(product: Product) {
	if (product.sizes?.length) return product.sizes.some((size) => sizeInStock(size));
	return product.stock == null || product.stock > 0;
}

const uploads = "/wp-content/uploads";

export const products: Product[] = [
	{
		slug: "veterans-outdoor-therapy-camo-hoodie-veteran-outdoor-apparel",
		name: "Veteran's Outdoor Therapy Camo Hoodie",
		shortName: "Camo Hoodie",
		price: 30,
		category: "Merchandise",
		description:
			"A warm, comfortable camouflage hoodie built for those who find clarity, strength, and healing in the wild. Soft midweight fleece, an adjustable hood, and a front kangaroo pocket make it ready for cool mornings and nights by the fire.",
		image: `${uploads}/products/camo-hoodie.jpg`,
		gallery: [`${uploads}/products/camo-hoodie.jpg`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
		featured: true,
	},
	{
		slug: "veterans-outdoor-therapy-performance-t-shirt-gray-orange",
		name: "Veteran's Outdoor Therapy Performance T-Shirt",
		shortName: "Performance T-Shirt",
		price: 40,
		category: "Merchandise",
		description:
			"A lightweight, moisture-wicking performance shirt with a breathable gray body and blaze-orange accents, designed for hikes, workouts, range days, and time in the field.",
		image: `${uploads}/products/performance-t-shirt.jpg`,
		gallery: [`${uploads}/products/performance-t-shirt.jpg`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
		featured: true,
	},
	{
		slug: "veterans-outdoor-therapy-pullover-hoodie-gray-hoodie",
		name: "Veteran's Outdoor Therapy Pullover Hoodie - Gray",
		shortName: "Gray Pullover Hoodie",
		price: 30,
		category: "Merchandise",
		description:
			"A soft gray pullover with an adjustable hood, kangaroo pocket, ribbed cuffs, and the Veteran's Outdoor Therapy mark on the chest.",
		image: `${uploads}/products/pullover-hoodie-gray.jpg`,
		gallery: [`${uploads}/products/pullover-hoodie-gray.jpg`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
	},
	{
		slug: "veterans-outdoor-therapy-pullover-hoodie-maroon-hoodie",
		name: "Veteran's Outdoor Therapy Pullover Hoodie - Maroon",
		shortName: "Maroon Pullover Hoodie",
		price: 30,
		category: "Merchandise",
		description:
			"A comfortable maroon pullover hoodie made for camp, evenings by the fire, and everyday support of the mission.",
		image: `${uploads}/products/pullover-hoodie-maroon.jpg`,
		gallery: [`${uploads}/products/pullover-hoodie-maroon.jpg`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
	},
	{
		slug: "veterans-outdoor-therapy-pullover-hoodie-tan-hoodie",
		name: "Veteran's Outdoor Therapy Pullover Hoodie - Tan",
		shortName: "Tan Pullover Hoodie",
		price: 30,
		category: "Merchandise",
		description:
			"A comfortable tan pullover hoodie featuring the Veteran's Outdoor Therapy logo, an adjustable hood, and a classic kangaroo pocket.",
		image: `${uploads}/products/pullover-hoodie-tan.webp`,
		gallery: [`${uploads}/products/pullover-hoodie-tan.webp`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
	},
	{
		slug: "veterans-outdoor-therapy-t-shirt-nature-inspired-veteran-apparel",
		name: "Veteran's Outdoor Therapy T-Shirt - Sage",
		shortName: "Sage Mission T-Shirt",
		price: 25,
		category: "Merchandise",
		description:
			"A soft sage-green unisex tee where mountains, wildlife, and open air symbolize healing, resilience, and purpose.",
		image: `${uploads}/products/t-shirt-sage.webp`,
		gallery: [`${uploads}/products/t-shirt-sage.webp`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
	},
	{
		slug: "veterans-outdoor-therapy-t-shirt-nature-inspired-veteran-apparel-burnt-orange",
		name: "Veteran's Outdoor Therapy T-Shirt - Burnt Orange",
		shortName: "Orange Mission T-Shirt",
		price: 25,
		category: "Merchandise",
		description:
			"A soft burnt-orange unisex tee with a durable nature-inspired mark, made for the trail, campfire, or everyday wear.",
		image: `${uploads}/products/t-shirt-orange.webp`,
		gallery: [`${uploads}/products/t-shirt-orange.webp`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
	},
	{
		slug: "veterans-outdoor-therapy-turkey-mug-ceramic-coffee-mug",
		name: "Veteran's Outdoor Therapy Turkey Mug",
		shortName: "Turkey Camp Mug",
		price: 25,
		category: "Merchandise",
		description:
			"A durable ceramic mug with a bold orange handle and interior, the mission logo on one side, and detailed wild turkey artwork on the other.",
		image: `${uploads}/products/turkey-mug.webp`,
		gallery: [`${uploads}/products/turkey-mug.webp`],
		stock: 20,
	},
	{
		slug: "veterans-outdoor-therapy-two-tone-camo-hoodie-outdoor-veteran-apparel",
		name: "Veteran's Outdoor Therapy Two-Tone Camo Hoodie",
		shortName: "Two-Tone Camo Hoodie",
		price: 50,
		category: "Merchandise",
		description:
			"A premium tan hoodie with camouflage sleeves and hood, a relaxed unisex fit, and durable mission artwork.",
		image: `${uploads}/products/two-tone-camo-hoodie.jpg`,
		gallery: [`${uploads}/products/two-tone-camo-hoodie.jpg`],
		sizes: [{ size: "S", stock: null }, { size: "M", stock: null }, { size: "L", stock: null }, { size: "XL", stock: null }, { size: "XXL", stock: null }],
		featured: true,
	},
	...[
		["custom-sponsor", "Custom Sponsor", 100],
		// The 2027 sponsor flyer's partner levels. The slugs are the old Bronze, Silver,
		// and Gold ones, kept so links and past orders still resolve.
		["bronze-sponsor", "Event & Program Partner", 3000],
		["silver-sponsor", "Signature Partner", 10000],
		["gold-sponsor", "Presenting Partner", 15000],
	].map(([slug, name, price]) => ({
		slug: String(slug),
		name: String(name),
		shortName: String(name),
		price: Number(price),
		category: "Sponsorships" as const,
		description:
			"Directly fund fully supported outdoor adventures that build connection, restore confidence, and create room for healing.",
		image: `${uploads}/2025/09/photo-069.jpg`,
		gallery: [`${uploads}/2025/09/photo-069.jpg`],
	})),
];

export type EventTemplate = "adventure" | "fundraiser";

export type Event = {
	slug: string;
	title: string;
	date: string;
	startDate: string;
	endDate: string;
	image: string;
	imagePosition?: ImagePosition;
	imagePositionMobile?: ImagePosition;
	type: string;
	location: string;
	summary: string;
	heroTitle: string;
	overviewTitle: string;
	overview: string;
	detailsTitle: string;
	details: string;
	ctaLabel: string;
	ctaHref: string;
	template: EventTemplate;
	published: boolean;
	featured: boolean;
	over: boolean;
	recapUrl?: string;
	/** A ticketing form (Zeffy) embedded in its own section on the event page until the event is over. */
	ticketsUrl?: string;
	/** The event's Facebook post, linked from the event page until the event is over. */
	facebookUrl?: string;
	sortOrder: number;
};

const participantDetails =
	"Details and registration information are shared with selected participants. Travel, core gear, meals, and activities are funded by our donors and sponsors.";

export const events: Event[] = [
	{
		slug: "missouri-turkey-hunt-2026",
		title: "Missouri Turkey Hunt",
		date: "April 30 - May 3, 2026",
		startDate: "2026-04-30",
		endDate: "2026-05-03",
		image: `${uploads}/2026/09/mo-turkey/underway-01.jpg`,
		type: "Hunt",
		location: "Missouri",
		summary: "Four Veterans completed the inaugural Missouri turkey hunt, with every hunter tagging a bird and two harvesting their first toms.",
		heroTitle: "Find connection in the spring woods.",
		overviewTitle: "A shared hunt with a larger purpose.",
		overview: participantDetails,
		detailsTitle: "What participants can expect",
		details: "Veterans from Ohio, Nebraska, and Missouri joined local landowners, guides, volunteers, and community supporters for the hunt.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: true,
		over: true,
		recapUrl: "https://www.facebook.com/share/p/1BNHxQBuq1/",
		sortOrder: 1,
	},
	{
		slug: "flint-hills-kansas-turkey-hunt-2026",
		title: "Flint Hills, KS Turkey Hunt",
		date: "May 14 - May 17, 2026",
		startDate: "2026-05-14",
		endDate: "2026-05-17",
		image: `${uploads}/2026/09/flint-hills/recap-04.jpg`,
		type: "Hunt",
		location: "Flint Hills, Kansas",
		summary: "A turkey hunt in the Flint Hills centered on challenge, recovery, and community.",
		heroTitle: "Head into the Flint Hills together.",
		overviewTitle: "Open country. Shared purpose.",
		overview: participantDetails,
		detailsTitle: "What participants can expect",
		details: "Veterans from Texas and Kansas gathered in the Flint Hills, hosted by Forest, Jardine, and Dru.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: true,
		over: true,
		recapUrl: "https://www.facebook.com/share/p/18AbcbA7td/",
		sortOrder: 2,
	},
	{
		slug: "rocky-point-archery-antelope-hunt-2026",
		title: "South Dakota Archery Antelope Hunt",
		date: "September 16 - September 20, 2026",
		startDate: "2026-09-16",
		endDate: "2026-09-20",
		image: `${uploads}/2026/09/antelope-sd/hero.jpg`,
		type: "Archery antelope hunt",
		location: "Belle Fourche, South Dakota",
		summary:
			"Five Soldiers from Nebraska, Missouri, South Dakota, and Oklahoma spent the weekend chasing antelope with a bow on the prairie outside Belle Fourche.",
		heroTitle: "Welcomed into Belle Fourche.",
		overviewTitle: "How the weekend went.",
		overview:
			"Five Soldiers traveled in from Nebraska, Missouri, South Dakota, and Oklahoma, and the little town of Belle Fourche took them in with open arms and huge hearts. Days were spent glassing and stalking antelope on horseback and on foot.",
		detailsTitle: "Who made it possible",
		details:
			"Three Arrows Outfitters hosted the hunt as its main sponsor and guided the Soldiers on the prairie. South Dakota Game, Fish and Parks and Bass Pro Shops in Rapid City supported the weekend, along with the volunteers whose hospitality carried it.",
		ctaLabel: "Read the field note",
		ctaHref: "/field-stories",
		recapUrl: "https://www.facebook.com/share/p/1M9FCCmjfr/",
		template: "adventure",
		published: true,
		featured: true,
		over: true,
		sortOrder: 3,
	},
	{
		slug: "coulter-lake-guest-ranch-2026",
		title: "Coulter Lake Guest Ranch",
		date: "July 8 - July 12, 2026",
		startDate: "2026-07-08",
		endDate: "2026-07-12",
		image: `${uploads}/2026/09/horseback/horseback-01.jpg`,
		type: "Female horseback camp",
		location: "Coulter Lake Guest Ranch, Rifle, Colorado",
		summary: "The first annual horseback riding adventure brought female Veterans from Alabama, Wisconsin, South Dakota, and Missouri together for a week in the saddle.",
		heroTitle: "Ride into room to reconnect.",
		overviewTitle: "A supported ranch experience.",
		overview: participantDetails,
		detailsTitle: "What participants can expect",
		details: "Kelly and Forest Keith, Dina, and Maru hosted the group, with first-year funding support from the Military Order of the Purple Heart.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: true,
		recapUrl: "https://www.facebook.com/share/p/18y8SZtxbM/",
		sortOrder: 4,
	},
	{
		slug: "poker-run-2026",
		title: "Poker Run",
		date: "June 20, 2026",
		startDate: "2026-06-20",
		endDate: "2026-06-20",
		image: `${uploads}/2026/09/pokerrun/pokerrun-2026-hero.jpg`,
		// Portrait photo in a 4:3 card: hold the frame on the rider, not the tarmac.
		imagePosition: "top",
		imagePositionMobile: "top",
		type: "Fundraiser",
		location: "Columbia, Missouri",
		summary: "Volunteers, sponsors, participants, and riders gathered for the second annual Poker Run, raising support for Veterans and Gold Star families.",
		heroTitle: "Ride with purpose.",
		overviewTitle: "Start and finish together.",
		overview: "The 2nd Annual Veteran's Outdoor Therapy Poker Run brought riders together for a powerful day supporting outdoor therapy programs.",
		detailsTitle: "Every mile funded recovery.",
		details: "Proceeds support fishing, hiking, camping, and hunting experiences that promote healing, camaraderie, and recovery.",
		ctaLabel: "Support the mission",
		ctaHref: "/donate",
		template: "fundraiser",
		published: true,
		featured: false,
		over: true,
		recapUrl: "https://www.facebook.com/share/p/184v81Y8s5/",
		sortOrder: 5,
	},
	{
		slug: "missouri-turkey-hunt-2027",
		title: "Missouri Turkey Hunt",
		date: "Spring 2027 (dates TBA)",
		startDate: "2027-04-01",
		endDate: "2027-05-31",
		image: `${uploads}/2026/09/mo-turkey/underway-01.jpg`,
		type: "Hunt",
		location: "Missouri",
		summary: "The Missouri Turkey Hunt returns for 2027. Exact dates will be announced soon.",
		heroTitle: "Find connection in the spring woods.",
		overviewTitle: "A shared hunt with a larger purpose.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans hunt turkey together in the Missouri woods.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 6,
	},
	{
		slug: "flint-hills-kansas-turkey-hunt-2027",
		title: "Flint Hills, KS Turkey Hunt",
		// KDWP's published 2027 regular spring turkey season.
		date: "Season April 14 - May 31, 2027 (trip dates TBA)",
		startDate: "2027-04-14",
		endDate: "2027-05-31",
		image: `${uploads}/2026/09/flint-hills/recap-04.jpg`,
		type: "Hunt",
		location: "Flint Hills, Kansas",
		summary: "The Flint Hills turkey hunt returns for 2027. Exact dates will be announced soon.",
		heroTitle: "Head into the Flint Hills together.",
		overviewTitle: "Open country. Shared purpose.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans hunt turkey together in the Kansas Flint Hills.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 7,
	},
	{
		slug: "coulter-lake-guest-ranch-2027",
		title: "Coulter Lake Guest Ranch",
		date: "Summer 2027 (dates TBA)",
		startDate: "2027-07-01",
		endDate: "2027-07-31",
		image: `${uploads}/2026/09/horseback/horseback-01.jpg`,
		type: "Female horseback camp",
		location: "Coulter Lake Guest Ranch, Rifle, Colorado",
		summary: "The horseback riding adventure returns for female Veterans in 2027. Exact dates will be announced soon.",
		heroTitle: "Ride into room to reconnect.",
		overviewTitle: "A supported ranch experience.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Days in the saddle at Coulter Lake Guest Ranch in Colorado.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 8,
	},
	{
		slug: "poker-run-2027",
		title: "Poker Run",
		date: "Summer 2027 (dates TBA)",
		startDate: "2027-06-01",
		endDate: "2027-06-30",
		image: `${uploads}/2026/09/pokerrun/pokerrun-05.jpg`,
		type: "Fundraiser",
		location: "Columbia, Missouri",
		summary: "The Poker Run returns in 2027 to raise money for Veterans and Gold Star families. Exact date will be announced soon.",
		heroTitle: "Ride with purpose.",
		overviewTitle: "Start and finish together.",
		overview: "The Veteran's Outdoor Therapy Poker Run returns in 2027, with an exact date to be announced.",
		detailsTitle: "Every mile funds recovery.",
		details: "Proceeds support fishing, hiking, camping, and hunting experiences that promote healing, camaraderie, and recovery.",
		ctaLabel: "Support the mission",
		ctaHref: "/donate",
		template: "fundraiser",
		published: true,
		featured: false,
		over: false,
		sortOrder: 9,
	},
	{
		slug: "white-river-fly-fishing-2027",
		title: "White River Fly Fishing",
		date: "Late Summer 2027 (dates TBA)",
		startDate: "2027-08-01",
		endDate: "2027-09-30",
		image: `${uploads}/2026/09/fishing/fishing-02.jpg`,
		type: "Fishing trip",
		location: "White River, Arkansas",
		summary: "The fly-fishing trip on Arkansas's White River returns for 2027. Exact dates will be announced soon.",
		heroTitle: "Cast into calmer water.",
		overviewTitle: "Days on the water.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans spend several days learning to fly fish on the White River.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 10,
	},
	{
		slug: "missouri-snagging-trip-2027",
		title: "Missouri Paddlefish Snagging Trip",
		// MDC's standing paddlefish snagging season on Truman Lake at Osceola.
		date: "Season March 15 - April 30, 2027 (trip dates TBA)",
		startDate: "2027-03-15",
		endDate: "2027-04-30",
		image: `${uploads}/2025/09/photo-006.jpg`,
		type: "Snagging trip",
		location: "Osceola, Missouri",
		summary: "The annual Missouri paddlefish snagging trip returns for 2027 at Osceola. Exact dates will be announced soon.",
		heroTitle: "Get back on the river.",
		overviewTitle: "A season built on volunteers.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans spend days snagging paddlefish and evenings around the campfire.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 11,
	},
	{
		slug: "wilderness-to-wellness-benefit-dinner-2027",
		title: "Wilderness to Wellness Benefit Dinner",
		date: "March 12, 2027",
		startDate: "2027-03-12",
		endDate: "2027-03-12",
		image: `${uploads}/2026/09/wilderness-to-wellness/dinner-03.jpg`,
		type: "Benefit dinner",
		location: "54 Country, Kingdom City, Missouri",
		summary: "The second annual Wilderness to Wellness dinner: an evening of food, fellowship, and auctions honoring Veterans and Gold Star families. RSVP by February 28.",
		heroTitle: "Good food, greater purpose, lasting impact.",
		overviewTitle: "Another year of fellowship and healing.",
		overview:
			"The dinner returns as an evening dedicated to honoring Veterans and Gold Star families: celebrating service, strengthening community, and finding renewal through the healing bonds of nature.",
		detailsTitle: "The evening",
		details:
			"Social hour starts at 5:30 PM, dinner at 6:30, and the live auction at 7:45, with music to follow. The night also has a silent auction, a gun raffle, a 50/50 raffle, and a cash bar.",
		ctaLabel: "Get tickets",
		ctaHref: "#tickets",
		ticketsUrl: "https://www.zeffy.com/en-US/ticketing/wilderness-to-wellness-2nd-annual-benefit-dinner",
		facebookUrl: "https://www.facebook.com/share/1EwQ9fgh4J/",
		template: "fundraiser",
		published: true,
		featured: true,
		over: false,
		sortOrder: 0,
	},
	// New for 2027, from the sponsor flyer's schedule. No dates yet; the start and
	// end dates only place each one on the calendar.
	{
		slug: "alaska-pow-mountain-hike-2027",
		title: "Alaska POW Mountain Hike",
		date: "2027 (dates TBA)",
		startDate: "2027-06-01",
		endDate: "2027-08-31",
		image: `${uploads}/2025/09/photo-053.jpg`,
		type: "Mountain hike",
		location: "Alaska",
		summary: "A mountain hike in Alaska for Veterans and Gold Star family members. Exact dates will be announced soon.",
		heroTitle: "Into the Alaska mountains.",
		overviewTitle: "A shared mountain experience.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans and Gold Star family members hike together in the Alaska mountains, honoring service and sacrifice.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 16,
	},
	{
		slug: "south-dakota-archery-antelope-hunt-2027",
		title: "South Dakota Archery Antelope Hunt",
		date: "2027 (dates TBA)",
		startDate: "2027-09-01",
		endDate: "2027-09-30",
		image: `${uploads}/2025/09/photo-083.jpg`,
		type: "Archery antelope hunt",
		location: "South Dakota",
		summary: "The archery antelope hunt returns to the South Dakota prairie in 2027. Exact dates will be announced soon.",
		heroTitle: "Back to the prairie.",
		overviewTitle: "Days on the prairie.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Days spent glassing and stalking antelope with a bow, on horseback and on foot.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 17,
	},
	{
		slug: "missouri-deer-hunt-2027",
		title: "Missouri Deer Hunt",
		date: "2027 (dates TBA)",
		startDate: "2027-11-01",
		endDate: "2027-11-30",
		image: `${uploads}/2026/09/mo-turkey/recap-05.jpg`,
		type: "Hunt",
		location: "Missouri",
		summary: "A new deer hunt in Missouri for 2027. Exact dates will be announced soon.",
		heroTitle: "Fall in the Missouri woods.",
		overviewTitle: "A shared hunt in the fall woods.",
		overview: "Details are shared with selected participants once dates are confirmed.",
		detailsTitle: "What participants can expect",
		details: "Veterans hunt deer together in the Missouri woods.",
		ctaLabel: "Apply for support",
		ctaHref: "/apply",
		template: "adventure",
		published: true,
		featured: false,
		over: false,
		sortOrder: 18,
	},
	// Trips that already had a field note but no event record, built from those
	// notes. Each takes the title of the same trip's 2027 record, so the two years
	// find each other.
	{
		slug: "missouri-paddlefish-snagging-2026",
		title: "Missouri Paddlefish Snagging Trip",
		date: "March 20-22, 2026",
		startDate: "2026-03-20",
		endDate: "2026-03-22",
		image: `${uploads}/2026/09/snagging/catch-01.jpg`,
		type: "Snagging trip",
		location: "Missouri River, Missouri",
		summary: "Veterans spent the weekend snagging paddlefish on the Missouri River and the evenings around the fire at camp.",
		heroTitle: "Days on the river, nights by the fire.",
		overviewTitle: "How the weekend went.",
		overview:
			"The 2026 Missouri snagging season went into the books with Veterans out on the river by day, pulling in paddlefish, and back at camp around the fire each night.",
		detailsTitle: "Who made it possible",
		details: "VFW Post 2657 and their Riders Group helped fund the trip, along with the volunteers who made it happen.",
		ctaLabel: "Read the field note",
		ctaHref: "/field-stories",
		recapUrl: "https://www.facebook.com/share/p/17xSyoKzX4/",
		template: "adventure",
		published: true,
		featured: false,
		over: true,
		sortOrder: 13,
	},
	{
		slug: "wilderness-to-wellness-benefit-dinner-2026",
		title: "Wilderness to Wellness Benefit Dinner",
		date: "March 13, 2026",
		startDate: "2026-03-13",
		endDate: "2026-03-13",
		image: `${uploads}/2026/09/wilderness-to-wellness/official-02.jpg`,
		type: "Benefit dinner",
		location: "54 Country, Missouri",
		summary: "A full house of Veterans, volunteers, sponsors, and supporting organizations at 54 Country for the first Wilderness to Wellness benefit dinner.",
		heroTitle: "The first Wilderness to Wellness dinner.",
		overviewTitle: "How the night went.",
		overview:
			"Veterans, volunteers, table sponsors, and supporting organizations filled 54 Country for an evening of food, fellowship, and fundraising, and Combat Veterans Motorcycle Association Chapter 4-7 joined the celebration.",
		detailsTitle: "Who made it possible",
		details: "The volunteers, the table sponsors, and every guest who placed a bid, donated, and shared in the evening.",
		ctaLabel: "Read the field note",
		ctaHref: "/field-stories",
		recapUrl: "https://www.facebook.com/share/p/18jSBLgpCR/",
		template: "fundraiser",
		published: true,
		featured: false,
		over: true,
		sortOrder: 14,
	},
	{
		slug: "white-river-fly-fishing-2026",
		title: "White River Fly Fishing",
		date: "August 28-31, 2026",
		startDate: "2026-08-28",
		endDate: "2026-08-31",
		image: `${uploads}/2026/09/fishing/fishing-04.jpg`,
		type: "Fishing trip",
		location: "Rainbow Drive Resort, White River, Arkansas",
		summary: "Veterans from Georgia and Missouri spent four days on Arkansas's White River learning to fly fish.",
		heroTitle: "Four days on the water.",
		overviewTitle: "How the trip went.",
		overview:
			"The group started with an afternoon of fly-casting basics, then waded in and spent the days finding fish, telling stories, and maybe picking up a new hobby.",
		detailsTitle: "Who made it possible",
		details:
			"Army Veteran Stan of Tat2flyfisher Guide Services taught the group to cast. Rainbow Drive Resort arranged an experienced guide for the trip, and Natural State Fly Shop supplied wader rentals.",
		ctaLabel: "Read the field note",
		ctaHref: "/field-stories",
		recapUrl:
			"https://www.facebook.com/permalink.php?story_fbid=pfbid02kwhiWbA6Ky1ZCPywcFXsdFybkEc6LpaA1iQMCyipNsCFxny57JRgJwja9qnibMh4l&id=61573994307519",
		template: "adventure",
		published: true,
		featured: false,
		over: true,
		sortOrder: 15,
	},
];

export const contributionCopy =
	"Not everyone can become a sponsoring partner — and that’s okay. Every donation, big or small, helps us give Veterans a chance to heal through the peace of the outdoors. Whether your gift helps provide a warm meal on a hunt, fuel for a fishing trip, or gear for an adventure, you’re directly impacting the lives of those who’ve served our nation. Join us in showing our Veterans that they are never alone on their journey to healing.";

const galleryFiles = `
2025/09/photo-001.jpg
2025/09/photo-002.jpg
2025/09/photo-003.jpg
2025/09/photo-004.jpg
2025/09/photo-005.jpg
2025/09/photo-006.jpg
2025/09/photo-007.jpg
2025/09/photo-008.jpg
2025/09/photo-009.jpg
2025/09/photo-010.jpg
2025/09/photo-011.jpg
2025/09/photo-012.jpg
2025/09/photo-013.jpg
2025/09/photo-014.jpg
2025/09/photo-015.jpg
2025/09/photo-016.jpg
2025/09/photo-017.jpg
2025/09/photo-018.jpg
2025/09/photo-019.jpg
2025/09/photo-020.jpg
2025/09/photo-021.jpg
2025/09/photo-022.jpg
2025/09/photo-023.jpg
2025/09/photo-024.jpg
2025/09/photo-025.jpg
2025/09/photo-026.jpg
2025/09/photo-027.jpg
2025/09/photo-028.jpg
2025/09/photo-029.jpg
2025/09/photo-030.jpg
2025/09/photo-031.jpg
2025/09/photo-032.jpg
2025/09/photo-033.jpg
2025/09/photo-034.jpg
2025/09/photo-035.jpg
2025/09/photo-036.jpg
2025/09/photo-037.jpg
2025/09/photo-038.jpg
2025/09/photo-039.jpg
2025/09/photo-040.jpg
2025/09/photo-041.jpg
2025/09/photo-042.jpg
2025/09/photo-043.jpg
2025/09/photo-044.jpg
2025/09/photo-045.jpg
2025/09/photo-046.jpg
2025/09/photo-047.jpg
2025/09/photo-048.jpg
2025/09/photo-049.jpg
2025/09/photo-050.jpg
2025/09/photo-051.jpg
2025/09/photo-052.jpg
2025/09/photo-053.jpg
2025/09/photo-054.jpg
2025/09/photo-055.jpg
2025/09/photo-056.jpg
2025/09/photo-057.jpg
2025/09/photo-058.jpg
2025/09/photo-059.jpg
2025/09/photo-060.jpg
2025/09/photo-061.jpg
2025/09/photo-062.jpg
2025/09/photo-063.jpg
2025/09/photo-064.jpg
2025/09/photo-065.jpg
2025/09/photo-066.jpg
2025/09/photo-067.jpg
2025/09/photo-068.jpg
2025/09/photo-069.jpg
2025/09/photo-070.jpg
2025/09/photo-071.jpg
2025/09/photo-072.jpg
2025/09/photo-073.jpg
2025/09/photo-074.jpg
2025/09/photo-075.jpg
2025/09/photo-076.jpg
2025/09/photo-077.jpg
2025/09/photo-078.jpg
2025/09/photo-079.jpg
2025/09/photo-080.jpg
2025/09/photo-081.jpg
2025/09/photo-082.jpg
2025/09/photo-083.jpg
2025/09/photo-084.jpg
2025/09/photo-085.jpg
2025/09/photo-086.jpg
2025/09/photo-087.jpg
2025/09/photo-088.jpg
2025/09/photo-089.jpg
2025/09/photo-090.jpg
2025/09/photo-091.jpg
2025/09/photo-092.jpg
2025/09/photo-093.jpg
2025/09/photo-094.jpg
2025/09/photo-095.jpg
2025/09/photo-096.jpg
2025/09/photo-097.jpg
2025/09/photo-098.jpg
2025/09/photo-099.jpg
2025/09/photo-100.jpg
2025/09/photo-101.jpg
2025/09/photo-102.jpg
2025/09/photo-103.jpg
2025/09/photo-104.jpg
2025/09/photo-105.jpg
2025/09/photo-106.jpg
2025/09/photo-107.jpg
2025/09/photo-108.jpg
2025/09/photo-109.jpg
2025/09/photo-110.jpg
2025/09/photo-111.jpg
2025/09/photo-112.jpg
2025/09/photo-113.jpg
2025/09/photo-114.jpg
2025/09/photo-115.jpg
2025/09/photo-116.jpg
2025/09/photo-117.jpg
2025/09/photo-118.jpg
2025/09/photo-119.jpg
2025/09/photo-120.jpg
2025/09/photo-121.jpg
2025/09/photo-122.jpg
2025/09/photo-123.jpg
2025/09/photo-124.jpg
2025/09/photo-125.jpg
2025/09/photo-126.jpg
2025/09/photo-127.jpg
2025/09/photo-128.jpg
2025/09/photo-129.jpg
2025/09/photo-130.jpg
2025/09/photo-131.jpg
2025/09/photo-132.jpg
2025/09/photo-133.jpg
2025/09/photo-134.png
2025/09/photo-135.jpg
2026/01/photo-136.jpeg
2026/01/photo-137.jpeg
2026/01/photo-138.jpeg
2026/01/photo-139.jpeg
2026/01/photo-140.jpeg
2026/01/photo-141.jpeg
2026/01/photo-142.jpeg
2026/01/photo-143.jpeg
2026/01/photo-144.jpeg
2026/01/photo-145.jpeg
2026/01/photo-146.jpeg
2026/01/photo-147.jpeg
2026/01/photo-148.jpeg
2026/01/photo-149.jpeg
2026/01/photo-150.jpeg
2026/01/photo-151.jpeg
2026/01/photo-152.jpeg
`
	.trim()
	.split("\n");

export type GalleryImage = {
	id: string;
	src: string;
	alt: string;
	caption?: string;
	tags: string[];
	year?: string;
	published: boolean;
	sortOrder: number;
	createdAt: string;
	updatedAt: string;
};

const excludedGalleryFiles = new Set(["2025/09/photo-134.png", "2025/09/photo-063.jpg"]);
const uniqueGalleryFiles = Array.from(new Set(galleryFiles)).filter((file) => !excludedGalleryFiles.has(file));
export const galleryImages: GalleryImage[] = uniqueGalleryFiles.map((file, index) => ({
	id: `local-${file.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "")}`,
	src: `${uploads}/${file}`,
	alt: "Veteran outdoor therapy experience in nature",
	tags: ["outdoors", "veteran support"],
	year: file.slice(0, 4),
	published: true,
	sortOrder: index + 1,
	createdAt: file.slice(0, 7),
	updatedAt: file.slice(0, 7),
}));

export const IMAGE_POSITIONS = [
	"center",
	"top",
	"bottom",
	"left",
	"right",
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right",
] as const;
export type ImagePosition = (typeof IMAGE_POSITIONS)[number];

/**
 * The CSS custom properties that drive object-position for a record's image. Spread into a style
 * prop; the stylesheet reads --focus and, below 900px, --focus-mobile.
 */
export function imageFocusStyle(record: { imagePosition?: ImagePosition; imagePositionMobile?: ImagePosition }) {
	return {
		"--focus": cssImagePosition(record.imagePosition),
		"--focus-mobile": cssImagePosition(record.imagePositionMobile, cssImagePosition(record.imagePosition)),
	} as Record<string, string>;
}

/** Turns a stored image position into a CSS object-position value. */
export function cssImagePosition(position?: string, fallback = "center") {
	return IMAGE_POSITIONS.includes((position || "") as ImagePosition) ? position!.replace("-", " ") : fallback;
}

export type Testimonial = {
	slug: string;
	quote: string;
	author: string;
	service: string;
	image?: string;
	imageAlt?: string;
	imagePosition?: ImagePosition;
	category?: string;
	published: boolean;
	sortOrder: number;
	createdAt: string;
	updatedAt: string;
	/** Star rating the person gave, when they submitted it through the site. */
	rating?: number;
	/** The event the story is about, by title, when submitted through the site. */
	event?: string;
	/** "website" for stories sent through Share your story; empty for ones entered in the admin. */
	source?: string;
	/** Private: shown in the admin only, never on a public page. */
	email?: string;
	/** Private: the submitter's phone digits, for the team only. */
	phone?: string;
	/** A website submission's review: pending until the admin approves or denies it. */
	review?: "pending" | "approved" | "denied";
};
export const testimonials: Testimonial[] = [
	{
		slug: "connie-stone-army",
		quote: "This event allowed me to gain confidence in myself as a Veteran's Advocate. Moving from Veteran in Need, to Veteran being Served, to Veterans serving Veterans has been a journey in healing and in life. To pass on a passion of mine to others that can bring hope and healing truly encompasses the mission of Veteran's Outdoor Therapy.",
		author: "Connie Stone",
		service: "Army (PH)",
		imagePosition: "center",
		category: "General",
		published: true,
		sortOrder: 1,
		createdAt: "2026-08-22",
		updatedAt: "2026-08-22",
	},
	{
		slug: "nancy-neal-air-force",
		quote: "I am so grateful for this experience! I genuinely enjoyed being around so many strong and inspiring Veterans. The hosts, Kelly, Forest, Dina, and Maru were so gracious and welcoming. I loved the home-cooked and family-style meals as well as the stimulating conversations. I really had such a great time.",
		author: "Nancy Neal",
		service: "Air Force",
		imagePosition: "center",
		category: "Horseback",
		published: true,
		sortOrder: 2,
		createdAt: "2026-07-12",
		updatedAt: "2026-07-12",
	},
	{
		slug: "female-veterans-healing",
		quote: "This event has meant everything to me. It was so amazing to connect with fellow female Veterans who get it. It has helped heal parts of me I didn't know needed it. Talking with Connie about same shared feelings has helped me realize I'm not alone and that seeking help can only help. Thank you for organizing this incredible trip.",
		author: "Anonymous",
		service: "Female Veteran",
		imagePosition: "center",
		category: "Horseback",
		published: true,
		sortOrder: 3,
		createdAt: "2026-07-12",
		updatedAt: "2026-07-12",
	},
	{
		slug: "ranch-hospitality",
		quote: "Thank you for welcoming us into your beautiful space. You have been so welcoming and accommodating to our group. I felt like a family member instead of a guest. Your ranch is truly stunning, and I would recommend it to anyone!",
		author: "Anonymous",
		service: "Female Veteran",
		imagePosition: "center",
		category: "Horseback",
		published: true,
		sortOrder: 4,
		createdAt: "2026-07-12",
		updatedAt: "2026-07-12",
	},
	{
			slug: "guided-rides-hospitality",
			quote: "Your hospitality is something to be admired. The food was amazing and the portions extremely generous! I walked away from each meal full and incredibly happy. Your guided rides were so informative and fun and your patience with us was admirable. I so enjoyed our conversations around the dinner table. Thank you both for everything.",
			author: "Anonymous",
			service: "Female Veteran",
			imagePosition: "center",
			category: "Horseback",
			published: true,
			sortOrder: 5,
			createdAt: "2026-07-12",
			updatedAt: "2026-07-12",
		},
		{
			slug: "tiffany-baker-army",
			quote: "Everyone was Phenomenal! The food was great! The amount of detail that went into not only the VOT portion but the stay at the ranch, was amazing. I felt so taken care of and spoiled. The instructions were thorough and made for a safe experience. Dinners with Kelly, Forest, Maru and Dina truly felt like we were one big family and felt really special…I haven't laughed that hard in a long time. I was so impressed that Maru and Dina not only served us food, but were guides and helped with all the horse stuff and made sure we had everything we needed. This event means a ton to me. I've been really stressed back at home and burning at both ends, and to just get away and disconnect a bit from reality and be able to be truly present in nature, somewhere beautiful & with good people gave my soul life again! The camaraderie is always something you miss when you leave the service so its nice to be around people who have gone through similar things as you. I got to do something I love, but also challenge myself and experience something I never have before. I'm so grateful to Kelly & Forest for opening up our home to us along with sharing their home and stories.",
			author: "Tiffany Baker",
			service: "Army (PH)",
			imagePosition: "center",
			category: "Horseback",
			published: true,
			sortOrder: 6,
			createdAt: "2026-07-12",
			updatedAt: "2026-07-12",
		},
		{
			slug: "heather-pippin-army",
			quote: "...You made us feel so welcomed, at home and like part of the family. Thank you for your kindness, your patience, and for creating an experience that reminded us of the healing power of community, nature and horses. We leave with full hearts and deep gratitude!",
			author: "Heather Pippin",
			service: "Army",
			imagePosition: "center",
			category: "Horseback",
			published: true,
			sortOrder: 7,
			createdAt: "2026-07-12",
			updatedAt: "2026-07-12",
		},
		{
			slug: "jourdan-smith-purple-heart",
			quote: "This being my first turkey hunt I had so many questions about turkey hunting that I thought I would annoy my guide. He answered every question I had and that meant a lot to me. The highs of getting my first turkey to watching 10 plus turkeys just out of range was amazing. Forest was so excited for me when I shot my bird it made me more excited. With the things that have gone on in my life, this turkey hunt is so good for my soul, like a reset. As this event comes to an end I feel so refreshed and so happy that I was invited. Overall experience was amazing with even more awesome people. So, thank you very much.",
			author: "Jourdan Smith",
			service: "Purple Heart Recipient",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 8,
			createdAt: "2026-05-17",
			updatedAt: "2026-05-17",
		},
		{
			slug: "ryan-fasano-purple-heart",
			quote: "Cooking was phenomenal! Food was delicious, well planned and plentiful. The amount of game we were able to locate was more than expected. The staff were professional, knowledgeable and very respectful! The coordination between hunters/guides allowed us to remain well informed and had a very good idea of what the plan for each day was. As a combat wounded Veteran that has recently retired; this hunt was an incredible opportunity to get into the outdoors with fellow vets and share stories and feel as though you are still part of something. Hunting is my biggest passion. It is more that just a hobby. It is a way of life; most of all – it is my therapy! I would come back to do this hunt every year if given the opportunity!",
			author: "Ryan Fasano",
			service: "Purple Heart Recipient",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 9,
			createdAt: "2026-05-17",
			updatedAt: "2026-05-17",
		},
		{
			slug: "tyler-fernlund-purple-heart",
			quote: "I really enjoyed the accommodation. The diversity of guide styles and switching people around with them was nice too. Friendly, down-to-earth people and environment. Practicing safety & checking our shot groups and verifying that hunter equipment capabilities met the demands prior to going out was nice. I enjoyed everything overall. The activity was true to the name \"Veteran's Outdoor Therapy\" I hadn't been out with other individuals of a similar background and doing what I love in a long time. It truly has been therapeutic and I am greatly appreciative!",
			author: "Tyler Fernlund",
			service: "Purple Heart Recipient",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 10,
			createdAt: "2026-05-17",
			updatedAt: "2026-05-17",
		},
		{
			slug: "eric-petersen-kansas",
			quote: "The lodging, Food, intel, guides, host, humor and companionship were all good. This event came at the right time for mental focus, clarity and a family break. Being able to see new states, get my first turkey, and learn from guides has helped me in my personal and professional life.",
			author: "Eric Petersen",
			service: "Veteran",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 11,
			createdAt: "2026-05-17",
			updatedAt: "2026-05-17",
		},
		{
			slug: "jerome-thurnau-missouri",
			quote: "The accommodation was amazing. So relaxed and truly made to feel welcoming and comfortable. This event was huge to me. I very rarely get away to do anything relaxing and enjoying. All of my get-aways tend to always involve work. It was amazing to be able to reconnect and see a few of the people I was deployed with to Iraq with.",
			author: "Jerome Thurnau",
			service: "Veteran",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 12,
			createdAt: "2026-05-03",
			updatedAt: "2026-05-03",
		},
		{
			slug: "dustin-raines-missouri",
			quote: "The guides that were used were amazing. The food was amazing, plenty of great land to have access to, and the lodging was great. The communication from Jason leading up to the event was excellent as well. This event let me put my everyday problems aside and decompress with fellow brothers who have been through the military life and combat like myself.",
			author: "Dustin Raines",
			service: "Veteran",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Turkey Hunt",
			published: true,
			sortOrder: 13,
			createdAt: "2026-05-03",
			updatedAt: "2026-05-03",
		},
		{
			slug: "derek-jones-rocky-point",
			quote: "Everything from the initial contact to departure was wonderful! The agenda was detailed and well thought out. The food, people, events, sleeping area and all were amazing! This event meant the world to me! It gave me hope again in America and our country. It made me realize that I am not alone and there are other members who have been through what I have. The community involved in this event was the best. They lifted my spirits so much! This whole event let me know America still has pockets of folks who believe in what I did and fully support my efforts. I truly needed to know America had my back. It was an emotional event for me, but it was very much needed. Thank you all for setting this up and volunteering your time, money, energy, and love for this event and showing us that America still cares.",
			author: "Derek Jones",
			service: "Veteran",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Antelope Hunt",
			published: true,
			sortOrder: 14,
			createdAt: "2025-09-16",
			updatedAt: "2025-09-16",
		},
		{
			slug: "james-peoples-snagging",
			quote: "Getting out on the water with Veteran's Outdoor Therapy was an incredible experience. There's a unique and powerful sense of connection that comes from being with fellow Veterans. We didn't need to explain our pasts; we just understood. We spent the weekend sharing stories, laughing, and enjoying the simple pleasure of fishing. It was more than a trip; it was a reminder of the brotherhood that stays with us long after we take off the uniform. I am incredibly grateful to this organization for creating these opportunities.",
			author: "James Peoples",
			service: "MSG (R), Army, Purple Heart Recipient",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Snagging",
			published: true,
			sortOrder: 15,
			createdAt: "2026-03-01",
			updatedAt: "2026-03-01",
		},
		{
			slug: "aaron-mattox-snagging",
			quote: "Seeing how everyone changed from feeling unsure at first arrival, to having awesome and exciting conversations on the second evening really opened my eyes to the great thing VOT is. Vets helping Vets. The fishing was fun and we got some good ones, but the camaraderie we all partook in was oh so good. I look forward to helping more in the future.",
			author: "Aaron Mattox",
			service: "Army",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Snagging",
			published: true,
			sortOrder: 16,
			createdAt: "2026-03-01",
			updatedAt: "2026-03-01",
		},
		{
			slug: "chris-shoaf-snagging",
			quote: "I had the opportunity to participate in Veteran's Outdoor Therapy's annual paddlefish snagging trip in March 2025, and it was an experience I won't forget. Being able to get outdoors and connect with other combat Veterans who have faced similar challenges was incredibly meaningful. There's something different about being around people who truly understand what you've been through without having to explain it. The camaraderie, support, and shared experiences made a lasting impact on me. The entire trip was well organized, and the environment they created allowed everyone to relax, open up, and just enjoy the moment. It was more than just a fishing trip; it was a chance to reset, reconnect, and be part of a community again. Because of how much this experience meant to me, I've volunteered to help with the 2026 snagging trip. I want to be part of giving other Veterans the same opportunity that meant so much to me. I highly recommend Veteran's Outdoor Therapy to any Veteran looking for connection, support, and a chance to get back outdoors with people who understand.",
			author: "Chris Shoaf",
			service: "Army",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Snagging",
			published: true,
			sortOrder: 17,
			createdAt: "2026-03-01",
			updatedAt: "2026-03-01",
		},
		{
			slug: "dustin-smith-snagging",
			quote: "This trip was needed so much more than I realized. It was great to get away with like-minded individuals. I didn't catch anything, but to me it wasn't about that, it was about sharing time with other soldiers again. I didn't really think I deserved to be chosen, but I'm so grateful I was. It did so much for my mind. Thank you so much for the opportunity. Truly appreciated!",
			author: "Dustin Smith",
			service: "Army, Purple Heart Recipient",
			image: undefined,
			imageAlt: undefined,
			imagePosition: "center",
			category: "Snagging",
			published: true,
			sortOrder: 18,
			createdAt: "2026-03-01",
			updatedAt: "2026-03-01",
		},
	];

export type FieldStory = {
	slug: string;
	title: string;
	date: string;
	datePublished: string;
	location: string;
	summary: string;
	image: string;
	imageAlt: string;
	imagePosition?: ImagePosition;
	imagePositionMobile?: ImagePosition;
	/** Tile this story's own photos behind the hero instead of showing the single hero image. */
	heroCollage?: boolean;
	body: string[];
	video?: { url: string; title: string };
	facebookLinks?: { href: string; label: string }[];
	reviewCategory?: string;
	galleryTag?: string;
	photoGalleries?: { title: string; photos: { src: string; alt: string }[] }[];
	programHref: string;
	programLabel: string;
	published: boolean;
};

export const fieldStories: FieldStory[] = [
	{
		slug: "coulter-lake-female-veteran-horseback-adventure-2026",
		title: "Healing on Horseback at Coulter Lake, Colorado",
		date: "July 8-12, 2026",
		datePublished: "2026-07-12",
		location: "Coulter Lake Guest Ranch, Rifle, Colorado",
		summary:
			"The first annual Coulter Lake Guest Ranch Horseback Riding Adventure welcomed female Veterans from four states for riding, shared meals, and time outdoors.",
		image: `${uploads}/2026/09/horseback/horseback-01.jpg`,
		imageAlt: "Images from the 2026 Coulter Lake Guest Ranch Trip",
		body: [
			"Female Veterans traveled from Alabama, Wisconsin, South Dakota, and Missouri for the first annual Coulter Lake Guest Ranch Horseback Riding Adventure in Rifle, Colorado, in July 2026.",
			"Kelly and Forest Keith, Dina, and Maru welcomed the group to the ranch for horseback riding, shared meals, open country, and time with other Veterans.",
			"The Military Order of the Purple Heart helped fund the experience during Veteran's Outdoor Therapy's first year.",
			"Over the following days, the group covered basic grooming, tacking, round pen work, and beginning riding practices with Connie Stone as their Equine Therapy Instructor, along with off-roading and a hike through Rifle Falls State Park.",
			"Videographer Amanda Trudell captured the trip on film, and Veteran's Outdoor Therapy is grateful to every volunteer and donor whose generosity made the experience possible.",
		],
		video: {
			url: "https://www.youtube-nocookie.com/embed/lDsib0mkSAM",
			title: "Healing through Horses - Veteran's Outdoor Therapy",
		},
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/1Fzt4iftJn/", label: "Read the arrival post on Facebook" },
			{ href: "https://www.facebook.com/share/p/19L9J99nGh/", label: "Read the mid-week update on Facebook" },
			{ href: "https://www.facebook.com/share/v/1JWQBKDUvb/", label: "Watch the recap video on Facebook" },
		],
		reviewCategory: "Horseback",
		galleryTag: "horseback",
		photoGalleries: [
			{
				title: "Photos from the trip",
				photos: [
					{ src: `${uploads}/2026/09/horseback/horseback-01.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
					{ src: `${uploads}/2026/09/horseback/horseback-06.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
					{ src: `${uploads}/2026/09/horseback/horseback-07.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
					{ src: `${uploads}/2026/09/horseback/horseback-08.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
					{ src: `${uploads}/2026/09/horseback/horseback-09.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
					{ src: `${uploads}/2026/09/horseback/horseback-10.jpg`, alt: "Images from the 2026 Coulter Lake Guest Ranch Trip" },
				],
			},
		],
		programHref: "/programs",
		programLabel: "Explore outdoor programs",
		published: true,
	},
	{
		slug: "second-annual-poker-run-2026",
		title: "Kickstands Up for the Second Annual Poker Run",
		date: "June 20, 2026",
		datePublished: "2026-06-20",
		location: "Head's Blacktop Harley-Davidson, Columbia, Missouri",
		summary:
			"Volunteers, sponsors, and participants gathered at Head's Blacktop Harley-Davidson for the second annual Poker Run, raising money to support Veterans and Gold Star families.",
		image: `${uploads}/2026/09/pokerrun/pokerrun-05.jpg`,
		imageAlt: "Images from the 2026 Poker Run",
		imagePosition: "top",
		imagePositionMobile: "top",
		body: [
			"Volunteers, sponsors, and participants gathered at Head's Blacktop Harley-Davidson in Columbia, Missouri, for the second annual Poker Run on June 20, 2026.",
			"The community fundraiser supported the outdoor program work behind Veteran hunts, fishing trips, horseback riding experiences, and other time in the field, all while everyone had a great time together. Win-win.",
			"Volunteer effort and local partnerships made the day possible. The event is one example of how supporters can contribute their time, networks, and event experience as well as financial support.",
		],
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/18S2gUCPoy/", label: "Read the recap on Facebook" },
		],
		galleryTag: "poker-run",
		photoGalleries: [
			{
				title: "Photos from the day",
				photos: [
					{ src: `${uploads}/2026/09/pokerrun/pokerrun-01.jpg`, alt: "Images from the 2026 Poker Run" },
					{ src: `${uploads}/2026/09/pokerrun/pokerrun-02.jpg`, alt: "Images from the 2026 Poker Run" },
					{ src: `${uploads}/2026/09/pokerrun/pokerrun-03.jpg`, alt: "Images from the 2026 Poker Run" },
					{ src: `${uploads}/2026/09/pokerrun/pokerrun-04.jpg`, alt: "Images from the 2026 Poker Run" },
					{ src: `${uploads}/2026/09/pokerrun/pokerrun-05.jpg`, alt: "Images from the 2026 Poker Run" },
				],
			},
		],
		programHref: "/fundraising-application",
		programLabel: "Volunteer or host an event",
		published: true,
	},
	{
		slug: "white-river-fly-fishing-2026",
		title: "First Casts on the White River, Arkansas",
		date: "August 28-31, 2026",
		datePublished: "2026-08-31",
		location: "Rainbow Drive Resort, White River, Arkansas",
		summary:
			"Veterans from Georgia and Missouri spent four days on Arkansas's White River learning to fly fish, guided by an Army Veteran instructor.",
		image: `${uploads}/2026/09/fishing/fishing-02.jpg`,
		imageAlt: "Images from the 2026 White River Fly Fishing Trip",
		body: [
			"Veterans from Georgia and Missouri spent four days on Arkansas's White River learning to fly fish in August 2026.",
			"Army Veteran Stan, owner of Tat2flyfisher Guide Services, spent an afternoon teaching the group the basics of fly casting before they waded into the river.",
			"Stories were told, memories were made, and healing was in the air as the group found the fish, and maybe a new hobby, in the outdoors.",
			"Rainbow Drive Resort arranged an experienced guide for the trip, and Natural State Fly Shop supplied wader rentals for the group.",
		],
		facebookLinks: [
			{
				href: "https://www.facebook.com/permalink.php?story_fbid=pfbid037CoZVJ75arJBLhZuPVqsk88m3mdJcX7UftjjhYNPR4ErzBQR72jXZdJxceMaUXfVl&id=61573994307519",
				label: "Read the fly-fishing lesson post on Facebook",
			},
			{
				href: "https://www.facebook.com/permalink.php?story_fbid=pfbid02kwhiWbA6Ky1ZCPywcFXsdFybkEc6LpaA1iQMCyipNsCFxny57JRgJwja9qnibMh4l&id=61573994307519",
				label: "Read the trip recap on Facebook",
			},
		],
		galleryTag: "fishing",
		photoGalleries: [
			{
				title: "The fly-casting lesson",
				photos: [
					{ src: `${uploads}/2026/09/fishing/fishing-06.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-07.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-08.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-09.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
				],
			},
			{
				title: "Stories were told, memories were made",
				photos: [
					{ src: `${uploads}/2026/09/fishing/fishing-01.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-03.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-04.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
					{ src: `${uploads}/2026/09/fishing/fishing-05.jpg`, alt: "Images from the 2026 White River Fly Fishing Trip" },
				],
			},
		],
		programHref: "/programs",
		programLabel: "Explore outdoor programs",
		published: true,
	},
	{
		slug: "flint-hills-kansas-turkey-hunt-2026",
		title: "Dawn in the Flint Hills: A Kansas Turkey Hunt",
		date: "May 14-17, 2026",
		datePublished: "2026-05-17",
		location: "Flint Hills, Kansas",
		summary:
			"Veterans from Texas and Kansas gathered in the Flint Hills for the first inaugural Kansas Turkey Hunt, hosted by Forest, Jardine, and Dru.",
		image: `${uploads}/2026/09/flint-hills/sunset-02.jpg`,
		imageAlt: "Images from the 2026 Flint Hills, KS Turkey Hunt",
		body: [
			"Veterans from Texas and Kansas joined together in the Flint Hills for the first inaugural Kansas Turkey Hunt in May 2026.",
			"Forest, Jardine, and Dru generously hosted the group, opening up their home for a weekend of chasing birds together.",
			"Tags and hearts were filled by the end of the trip. The weather and scenery were perfect, and the camaraderie shared with fellow brothers was top notch.",
		],
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/1Du6u23hSF/", label: "Read the arrival post on Facebook" },
			{ href: "https://www.facebook.com/share/p/1DkWQjT6X9/", label: "Watch the video on Facebook" },
			{ href: "https://www.facebook.com/share/p/1GxJEPVU8n/", label: "Read the recap on Facebook" },
		],
		galleryTag: "flint-hills",
		photoGalleries: [
			{
				title: "Arrival in the Flint Hills",
				photos: [
					{ src: `${uploads}/2026/09/flint-hills/arrival-01.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/arrival-02.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/arrival-03.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/arrival-04.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/arrival-05.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
				],
			},
			{
				title: "Out at first light",
				photos: [
					{ src: `${uploads}/2026/09/flint-hills/sunset-01.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/sunset-02.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
				],
			},
			{
				title: "Tags filled",
				photos: [
					{ src: `${uploads}/2026/09/flint-hills/recap-01.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/recap-02.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/recap-03.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/recap-04.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
					{ src: `${uploads}/2026/09/flint-hills/recap-05.jpg`, alt: "Images from the 2026 Flint Hills, KS Turkey Hunt" },
				],
			},
		],
		programHref: "/programs/veteran-hunting",
		programLabel: "Explore veteran hunting",
		published: true,
	},
	{
		slug: "missouri-turkey-hunt-2026",
		title: "Four Birds on Missouri’s First Turkey Hunt",
		date: "April 30 - May 4, 2026",
		datePublished: "2026-05-04",
		location: "Missouri",
		summary:
			"Veterans from Ohio, Nebraska, and Missouri gathered for the inaugural Missouri Turkey Hunt, tagging four birds and spending a day catfishing on the river.",
		image: `${uploads}/2026/09/mo-turkey/underway-01.jpg`,
		imageAlt: "Images from the 2026 Missouri Turkey Hunt",
		body: [
			"Veterans from Ohio, Nebraska, and Missouri gathered for the inaugural Missouri Turkey Hunt in early May 2026, combining turkey hunting with a day of catfishing on the river.",
			"Huge thanks to Conservation Federation of Missouri for their support and to all the volunteers who helped make the hunt possible.",
			"By the time the hunt came to a close, all four hunters had tagged a bird, with two of them harvesting their first toms, and every bird over 22 lbs.",
			"Thank you to Zachary Martin, Kevin Spatafora, Travis Doerhoff, and Hunter Fansler for getting the guys on the birds, and to John Spatafora, Chris Shoaf, and Aaron Mattox for putting them on the fish.",
		],
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/19SyiWwjLQ/", label: "Read the mid-hunt update on Facebook" },
			{ href: "https://www.facebook.com/share/p/1cBZ4V3MQ7/", label: "Read the recap on Facebook" },
		],
		galleryTag: "mo-turkey",
		photoGalleries: [
			{
				title: "The hunt is underway",
				photos: [
					{ src: `${uploads}/2026/09/mo-turkey/underway-01.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/underway-02.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/underway-03.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/underway-04.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/underway-05.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
				],
			},
			{
				title: "Tags filled, and time on the water",
				photos: [
					{ src: `${uploads}/2026/09/mo-turkey/recap-01.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/recap-02.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/recap-03.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/recap-04.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
					{ src: `${uploads}/2026/09/mo-turkey/recap-05.jpg`, alt: "Images from the 2026 Missouri Turkey Hunt" },
				],
			},
		],
		programHref: "/programs/veteran-hunting",
		programLabel: "Explore veteran hunting",
		published: true,
	},
	{
		slug: "missouri-paddlefish-snagging-2026",
		title: "Spoonbill and Campfires on the Missouri River",
		date: "March 20-22, 2026",
		datePublished: "2026-03-22",
		location: "Missouri River, Missouri",
		summary:
			"The 2026 Missouri snagging season wrapped with Veterans pulling paddlefish from the river, campfire evenings, and a season made possible by dedicated volunteers.",
		image: `${uploads}/2026/09/snagging/catch-01.jpg`,
		imageAlt: "Images from the 2026 Missouri Paddlefish Snagging Trip",
		body: [
			"Well, our 2026 Missouri snagging season is in the books! Veterans spent their days out on the river snagging paddlefish, and their evenings back at camp around the fire.",
			"Thank you to all the volunteers who helped make this event happen. We couldn't do it without you!",
			"Special thanks as well to VFW Post 2657 and their Riders Group for helping fund this event this year.",
		],
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/19EjeEUop1/", label: "Read the recap on Facebook" },
		],
		galleryTag: "snagging",
		photoGalleries: [
			{
				title: "Out on the river",
				photos: [
					{ src: `${uploads}/2026/09/snagging/snagging-01.jpg`, alt: "Images from the 2026 Missouri Paddlefish Snagging Trip" },
					{ src: `${uploads}/2026/09/snagging/catch-01.jpg`, alt: "Images from the 2026 Missouri Paddlefish Snagging Trip" },
					{ src: `${uploads}/2026/09/snagging/catch-02.jpg`, alt: "Images from the 2026 Missouri Paddlefish Snagging Trip" },
				],
			},
			{
				title: "Evenings at camp",
				photos: [
					{ src: `${uploads}/2026/09/snagging/campfire-01.jpg`, alt: "Images from the 2026 Missouri Paddlefish Snagging Trip" },
					{ src: `${uploads}/2026/09/snagging/camp-01.jpg`, alt: "Images from the 2026 Missouri Paddlefish Snagging Trip" },
				],
			},
		],
		reviewCategory: "Snagging",
		programHref: "/programs",
		programLabel: "Explore outdoor programs",
		published: true,
	},
	{
		slug: "wilderness-to-wellness-benefit-dinner-2026",
		title: "A Full House at the First Wilderness to Wellness Dinner",
		date: "March 13, 2026",
		datePublished: "2026-03-13",
		location: "54 Country, Missouri",
		summary:
			"Veterans, sponsors, and supporting organizations packed the house at 54 Country for Veteran's Outdoor Therapy's inaugural Wilderness to Wellness benefit dinner.",
		image: `${uploads}/2026/09/wilderness-to-wellness/official-02.jpg`,
		imageAlt: "Images from the 2026 Wilderness to Wellness Benefit Dinner",
		body: [
			"Veteran's Outdoor Therapy hosted its inaugural Wilderness to Wellness benefit dinner at 54 Country, bringing together Veterans, volunteers, sponsors, and supporting organizations for an evening of food, fellowship, and fundraising.",
			"\"What an incredible night at the Veteran's Outdoor Therapy Inaugural Benefit Dinner,\" the organization shared afterward. \"We want to say THANK YOU to everyone who made our first banquet a success. To our volunteers, your time, energy, and passion are the backbone of this organization. To our table sponsors, your support helps us continue providing life-changing experiences for our Veterans and Gold Star Families. And to every guest who showed up, placed bids, donated, and shared in the evening, you are the reason this mission continues.\"",
			"Combat Veterans Motorcycle Association Chapter 4-7 joined the celebration as well, and shared afterward: \"Great evening at Veteran's Outdoor Therapy Inaugural Benefit Dinner, with a full house of veterans and other supporting organizations. Already looking forward to next year's event!\"",
			"The dinner raised support for the hunts, fishing trips, horseback rides, and other outdoor experiences that make up the Wilderness to Wellness mission, and set the stage for it to become an annual tradition.",
		],
		facebookLinks: [
			{ href: "https://www.facebook.com/share/p/18jSBLgpCR/", label: "Read the recap on Facebook" },
			{ href: "https://www.facebook.com/share/p/1ED884Mj3j/", label: "See Combat Veterans MC Chapter 4-7's post" },
		],
		galleryTag: "wilderness-to-wellness",
		photoGalleries: [
			{
				title: "A full house for a good cause",
				photos: [
					{ src: `${uploads}/2026/09/wilderness-to-wellness/official-01.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/official-02.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/official-03.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/official-04.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/official-05.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/dinner-01.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/dinner-02.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/dinner-04.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
					{ src: `${uploads}/2026/09/wilderness-to-wellness/dinner-05.jpg`, alt: "Images from the 2026 Wilderness to Wellness Benefit Dinner" },
				],
			},
		],
		programHref: "/programs",
		programLabel: "Explore outdoor programs",
		published: true,
	},
];

/** Short mission for the homepage; the About page carries `missionLong`. */
export const mission =
	"Hunting, fishing, horseback riding, hiking, and camping give previously deployed Veterans and Gold Star families room to reconnect with open country and with themselves: hard effort in fresh air, quiet when quiet is needed, and the company of people who understand without being told. Our hope is that it outlasts the trip.";

/** Full mission statement for the About page. */
export const missionLong =
	"At Veteran's Outdoor Therapy, we believe the outdoors reaches places that waiting rooms cannot. Our mission is to honor the service of Soldiers who have been deployed — and who, in some instances, carry the wounds of war, both the ones that are visible and the ones that are not — by bringing them into open country. We extend that same welcome to Gold Star families and their children, whose loss is its own kind of deployment.\n\nHunting, fishing, horseback riding, hiking, and camping offer a blend of physical activity, camaraderie, and emotional healing that no clinic can replicate: hard effort in fresh air, quiet when quiet is needed, and the company of people who understand without being told, and room to reconnect with open country and with themselves.\n\nTime out there takes the edge off the stress a person is carrying, steadies mental well-being, and builds the resilience that makes the transition back to civilian life easier to walk. Our hope is that what happens out there lasts: a step toward healing, and a community that is still standing beside them long after the trip ends.";

