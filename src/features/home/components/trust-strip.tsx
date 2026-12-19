import { MapPinIcon, PackageIcon, SmartphoneIcon, TruckIcon } from "lucide-react";

import { site } from "@/lib/site";

const reasons = [
  {
    title: "Countrywide Delivery",
    text: "Crated delivery across Kenya. We agree the price with you by phone.",
    icon: PackageIcon,
  },
  {
    title: "Free Farm Pickup",
    text: `Collect your order in ${site.town} and see it before you take it home.`,
    icon: MapPinIcon,
  },
  {
    title: "Live-Arrival Guarantee",
    text: "Ventilated timber crates and 48-hour cover.",
    icon: TruckIcon,
  },
  {
    title: "Pay with M-Pesa or Card",
    text: "Secure checkout by Paystack. Approve on your phone or use your card.",
    icon: SmartphoneIcon,
  },
];

export function TrustStrip() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {reasons.map(({ title, text, icon: Icon }) => (
        <div key={title} className="flex flex-col gap-1 border bg-card p-6">
          <Icon className="mb-2 size-6 text-primary" />
          <h3 className="type-title-md">{title}</h3>
          <p className="type-body-sm text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}
