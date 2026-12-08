import type { Metadata } from "next";
import { Barlow_Condensed, Poppins } from "next/font/google";
import Script from "next/script";
import { ImageGuard } from "@/components/image-guard";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, CONTACT_EMAIL, EIN, FACEBOOK_URL, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Google Tag Manager container; Google Analytics is configured inside it.
const GTM_ID = "GTM-PK8V7T5G";

// Poppins carries the site: body copy and headings alike.
const poppins = Poppins({
	variable: "--font-body",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
});

// Barlow Condensed is kept for the small accents only: eyebrows, tags, and captions.
const barlow = Barlow_Condensed({
	variable: "--font-accent",
	subsets: ["latin"],
	weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
	description: SITE_DESCRIPTION,
	applicationName: SITE_NAME,
	openGraph: {
		title: SITE_NAME,
		description: SITE_DESCRIPTION,
		url: "/",
		siteName: SITE_NAME,
		type: "website",
		images: [{ url: OG_IMAGE, alt: SITE_NAME }],
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_NAME,
		description: SITE_DESCRIPTION,
		images: [OG_IMAGE],
	},
	robots: { index: true, follow: true },
	icons: {
		icon: [
			{ url: "/vot-icon-192.png", sizes: "192x192", type: "image/png" },
			{ url: "/vot-icon-512.png", sizes: "512x512", type: "image/png" },
		],
		apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	const organizationSchema = {
		"@context": "https://schema.org",
		"@type": ["Organization", "NGO"],
		"@id": `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: SITE_URL,
		logo: absoluteUrl("/vot-logo-original.png"),
		description: SITE_DESCRIPTION,
		email: CONTACT_EMAIL,
		nonprofitStatus: "Nonprofit501c3",
		taxID: EIN,
		sameAs: [FACEBOOK_URL, "https://www.instagram.com/veteransoutdoortherapy"],
		contactPoint: { "@type": "ContactPoint", contactType: "general inquiries", email: CONTACT_EMAIL },
	};
	const websiteSchema = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: SITE_URL,
		description: SITE_DESCRIPTION,
		publisher: { "@id": `${SITE_URL}/#organization` },
	};
	return (
		<html lang="en" className={`${poppins.variable} ${barlow.variable}`}>
			<body>
				<noscript>
					<iframe
						src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
						height="0"
						width="0"
						style={{ display: "none", visibility: "hidden" }}
					/>
				</noscript>
				<Script id="google-tag-manager" strategy="afterInteractive">
					{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
				</Script>
				<JsonLd data={[organizationSchema, websiteSchema]} />
				<CartProvider>
					<ImageGuard />
					<Header />
					<main>{children}</main>
					<Footer />
				</CartProvider>
			</body>
		</html>
	);
}
