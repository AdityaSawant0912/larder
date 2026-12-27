import type { Metadata } from "next";
import { Caveat, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { GrainOverlay } from "@/components/grain-overlay";
import "./globals.css";

// Display face for item names / screen titles only (docs/06); IBM Plex
// Sans for body copy; IBM Plex Mono for quantities/days-left/thresholds.
const display = Caveat({
  variable: "--font-display",
  weight: ["600", "700"],
  subsets: ["latin"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const data = IBM_Plex_Mono({
  variable: "--font-data",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://larder.adityasawant.dev"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Larder", url: "./" },
  twitter: { card: "summary_large_image" },
  title: "Larder",
  description: "Track what's in your pantry, and what to grab next.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${data.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <QueryProvider>
            <TooltipProvider>
              <GrainOverlay />
              {/* flex-1, not min-h-full: percentage heights need an
                  ancestor with a *definite* `height`, and body only has
                  `min-height` — flex-grow sidesteps that and reliably
                  fills the viewport so the sidebar/content chain below
                  can stretch to full height. */}
              <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
              <Toaster />
            </TooltipProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
