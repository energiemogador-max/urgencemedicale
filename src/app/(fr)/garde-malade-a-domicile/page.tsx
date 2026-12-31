import type { Metadata } from "next";
import { ServiceRoute, serviceMetadata } from "@/lib/route-factories";

export function generateMetadata(): Metadata {
  return serviceMetadata("garde-malade-a-domicile");
}

export default function Page() {
  return <ServiceRoute serviceSlug="garde-malade-a-domicile" />;
}
