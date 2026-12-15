import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Nav } from "@/components/nav";
import { casesIndex, getSearchCampaigns } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://verdant-campaign-agent.vercel.app"
  ),
  title: {
    default: "Verdant · Are the campaigns working?",
    template: "%s · Verdant",
  },
  description:
    "Verdant — an AI campaign budget agent evaluated across 500 marketing requests and 30 client campaigns. 100% hard-check pass rate, 100% optimum match, $0 cost.",
  openGraph: {
    title: "Verdant · Are the campaigns working?",
    description:
      "500 campaign budget decisions across 30 brands. 100% hard-check pass rate and 100% optimum allocation match.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verdant · Are the campaigns working?",
    description: "500 campaign budget decisions · 100% hard checks · $0 cost.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchCampaigns = getSearchCampaigns();
  const searchCases = casesIndex.map((c) => ({
    id: c.id,
    brand: c.brand,
    questionExcerpt: c.questionExcerpt,
  }));

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full font-sans text-[#ECFDF5] selection:bg-emerald-500/30 selection:text-[#ECFDF5]">
        <TooltipProvider delay={150}>
          <div className="min-h-screen px-2 py-3 sm:px-4 sm:py-5 lg:px-6">
            <div className="dashboard-shell mx-auto max-w-[1400px] overflow-hidden rounded-3xl">
              <Nav campaigns={searchCampaigns} cases={searchCases} />
              <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7">
                {children}
              </main>
            </div>
          </div>
        </TooltipProvider>
      </body>
    </html>
  );
}
