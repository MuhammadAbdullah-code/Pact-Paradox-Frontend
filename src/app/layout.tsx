import type { Metadata } from "next";
import { Toaster } from "sonner";
import { NavbarServer } from "@/components/site/navbar-server";
import { FooterServer } from "@/components/site/footer-server";
import { FloatingActions } from "@/components/site/floating-actions";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Pact Paradox", template: "%s | Pact Paradox" },
  description:
    "Pact Paradox is a premium digital marketing agency delivering SEO, paid media, brand and web builds that move revenue. 240+ brands scaled, 97% retention.",
  authors: [{ name: "Pact Paradox" }],
  openGraph: {
    siteName: "Pact Paradox",
    type: "website",
    images: [
      {
        url: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/2fdfe09b-7ddc-409c-88c6-6b0ad66c6093",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/2fdfe09b-7ddc-409c-88c6-6b0ad66c6093",
    ],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") ?? headersList.get("x-pathname") ?? "";
  const isAdmin = pathname.startsWith("/admin");

  // Load pixel config — only inject on public (non-admin) pages
  let metaPixelId = "";
  if (!isAdmin) {
    try {
      // First check environment variables (works on Vercel)
      const envPixelId = process.env.META_PIXEL_ID?.trim();
      const envPixelEnabled = process.env.META_PIXEL_ENABLED === "true";

      if (envPixelId && envPixelEnabled) {
        metaPixelId = envPixelId;
      } else {
        // Fallback to API (for local dev)
        const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
        const res = await fetch(`${base}/api/pixels`, { cache: "no-store" });
        if (res.ok) {
          const pixels = await res.json() as { meta?: { pixel_id?: string; enabled?: boolean } };
          if (pixels?.meta?.enabled && pixels.meta.pixel_id?.trim()) {
            metaPixelId = pixels.meta.pixel_id.trim();
          }
        }
      }
    } catch {
      // Pixel config unavailable — skip injection silently
    }
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="icon" href="/favicon.png" type="image/png" />
        {/* Meta Pixel — only injected when enabled and pixel ID is set */}
        {metaPixelId && (
          <>
            <script
              id="meta-pixel"
              dangerouslySetInnerHTML={{
                __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');
                `.trim(),
              }}
            />
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1" alt="" />`,
              }}
            />
          </>
        )}
      </head>
      <body>
        {!isAdmin && <NavbarServer />}
        <main>{children}</main>
        {!isAdmin && <FooterServer />}
        {!isAdmin && <FloatingActions />}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
