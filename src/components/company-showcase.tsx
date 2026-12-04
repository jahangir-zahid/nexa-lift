import Link from "next/link";
import { ArrowUpRight, Blocks, Compass, Megaphone, Network, Settings2, TrendingUp, Wallet } from "lucide-react";
import { services } from "@/content/services";

const icons = [Compass, Blocks, Megaphone, Wallet, Network, Settings2, TrendingUp];

export function CompanyShowcase() {
  return <section className="company-showcase" aria-labelledby="company-showcase-title">
    <div className="wrap">
      <div className="company-showcase-head">
        <div><div className="eyebrow eyebrow--coral">Connected capabilities</div><h2 id="company-showcase-title">The pieces behind a stronger business.</h2></div>
        <p>Bring one challenge or a broader ambition. Explore the practical capabilities that can help move the work forward.</p>
      </div>
      <div className="capability-showcase-grid">
        {services.map((service, index) => {
          const Icon = icons[index];
          return <Link className="capability-showcase-card" href={`/services/${service.slug}`} key={service.slug}>
            <span className="capability-showcase-icon"><Icon size={20} strokeWidth={1.7} /></span>
            <span className="capability-showcase-number">{service.no}</span>
            <strong>{service.name}</strong>
            <span className="capability-showcase-desc">{service.desc}</span>
            <ArrowUpRight className="capability-showcase-arrow" size={17} aria-hidden="true" />
          </Link>;
        })}
      </div>
    </div>
  </section>;
}
