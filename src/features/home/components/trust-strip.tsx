import {
  BadgeCheckIcon,
  SmartphoneIcon,
  SyringeIcon,
  TruckIcon,
} from "lucide-react";

const reasons = [
  {
    title: "Ringed Birds",
    text: "Adult birds carry a ring ID you can check on arrival.",
    icon: BadgeCheckIcon,
  },
  {
    title: "Vaccination Records",
    text: "See each bird's vaccination notes before you buy.",
    icon: SyringeIcon,
  },
  {
    title: "Live-Arrival Guarantee",
    text: "Ventilated timber crates and 48-hour cover.",
    icon: TruckIcon,
  },
  {
    title: "Pay with M-Pesa",
    text: "Approve the payment on your phone. No card needed.",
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
