import { MapPin } from "lucide-react";
import type { Provider } from "../providers";

const categoryColors: Record<string, string> = {
  "IT Services": "blue",
  Accounting: "green",
  Legal: "violet",
  "Digital Marketing": "amber",
  "Business Consulting": "rose",
};

export function ProviderCard({ provider }: { provider: Provider }) {
  const initials = provider.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <article className="provider-card flex h-full flex-col">
      <div className="flex items-start gap-3.5">
        <span
          className="avatar"
          data-color={categoryColors[provider.category]}
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <h2 className="provider-name">{provider.name}</h2>
          <p className="provider-category">{provider.category}</p>
        </div>
      </div>
      <p className="provider-description">{provider.description}</p>
      <p className="provider-city">
        <MapPin size={15} aria-hidden="true" />
        {provider.city}
      </p>
    </article>
  );
}
