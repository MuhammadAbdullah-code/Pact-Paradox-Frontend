import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Pact Paradox Admin" },
  robots: { index: false, follow: false },
};

// Root layout handles <html>/<body> and conditionally hides the
// public navbar/footer for /admin routes via middleware + x-pathname header.
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
