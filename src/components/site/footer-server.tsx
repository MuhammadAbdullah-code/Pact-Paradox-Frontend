import { getServices, getContactInfo } from "@/lib/api";
import { Footer } from "./footer";

export async function FooterServer() {
  const [services, contactInfo] = await Promise.all([
    getServices().catch(() => []),
    getContactInfo().catch(() => ({
      email: "", phone: "", address: "", hours: "", website: "", social: {},
    })),
  ]);
  return <Footer services={services} contactInfo={contactInfo} />;
}
