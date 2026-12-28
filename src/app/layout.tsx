import type { Metadata, Viewport } from "next";
import { Noto_Sans_Kannada, Playfair_Display, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE_URL, TEAM_EMAIL } from "@/lib/site";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
const kannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: "600",
  variable: "--font-kannada",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "The Green Gang | Hasire Usiru", template: "%s | The Green Gang" },
  description:
    "A youth-led green revolution, beginning with one proposed school pilot. Bengaluru by 2030. India by 2035. Three trees per citizen by 2047.",
  openGraph: { siteName: "The Green Gang", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e7f9e2" };

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Green Gang",
  alternateName: "Hasire Usiru",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: TEAM_EMAIL,
  description: "A proposed youth-led green movement, starting with one school in Bengaluru.",
  parentOrganization: { "@type": "Organization", name: "Curly Gurly" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${kannada.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
