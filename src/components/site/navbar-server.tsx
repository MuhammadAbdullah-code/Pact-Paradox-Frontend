import { getServices, getContactInfo } from "@/lib/api";
import { Navbar } from "./navbar";

export async function NavbarServer() {
  const [services, contactInfo] = await Promise.all([
    getServices().catch(() => []),
    getContactInfo().catch(() => ({
      email: "", phone: "", address: "", hours: "", website: "", social: {},
    })),
  ]);
  return <Navbar services={services} contactInfo={contactInfo} />;
}
