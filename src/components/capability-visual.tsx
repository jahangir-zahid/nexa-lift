import type { ReactNode } from "react";
import {
  ArrowRight,
  Blocks,
  Building2,
  Cloud,
  Compass,
  Database,
  FileText,
  Heart,
  Layers,
  Mail,
  MessageCircle,
  Network,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";

type VisualProps = { slug: string };

const titles: Record<string, string> = {
  "business-foundation": "A business, built on a clear plan",
  technology: "Connected digital infrastructure",
  "branding-marketing": "Brand and digital presence",
  finance: "Financial planning and reporting",
  sales: "Customer conversations and pipeline",
  "people-operations": "Roles and operating structure",
  growth: "A practical path to improvement",
};

function StrategyVisual() {
  return <div className="visual-art visual-art--strategy">
    <div className="strategy-direction"><Compass size={22} /><span>Strategic direction</span><small>Decisions start with a destination</small></div>
    <div className="strategy-connector" aria-hidden="true"><i /><i /><i /></div>
    <div className="strategy-foundations"><article><span>01</span><strong>Business model</strong><small>How the work creates value</small></article><article><span>02</span><strong>Operating plan</strong><small>People, priorities and resources</small></article><article><span>03</span><strong>Next decision</strong><small>A route from idea to action</small></article></div>
  </div>;
}

function TechnologyVisual() {
  return <div className="visual-art visual-art--technology">
    <div className="technology-cloud"><Cloud size={24} /><strong>Cloud platform</strong><span>Shared digital foundation</span></div>
    <div className="technology-branches" aria-hidden="true"><i /><i /><i /></div>
    <div className="technology-systems"><article><Blocks size={19} /><span>Applications</span></article><article><Workflow size={19} /><span>Integrations</span></article><article><Database size={19} /><span>Business data</span></article></div>
    <div className="technology-footer"><ShieldCheck size={15} /> Secure, connected systems</div>
  </div>;
}

function BrandingVisual() {
  return <div className="visual-art visual-art--brand">
    <div className="brand-phone"><div className="brand-phone-top"><span /><span>YOUR BRAND</span><span>•••</span></div><div className="brand-phone-content"><div className="brand-content-monogram">N</div><strong>Make the first impression count.</strong><span>Brand story · Digital content</span></div><div className="brand-phone-actions"><Heart size={15} /><MessageCircle size={15} /><ArrowRight size={15} /></div></div>
    <div className="brand-channel"><span className="brand-channel-label"><Smartphone size={15} /> Digital presence</span><div className="brand-channel-card"><div><span>01</span><strong>Identity</strong></div><div><span>02</span><strong>Content</strong></div><div><span>03</span><strong>Engagement</strong></div></div><div className="brand-engagement"><span><Heart size={15} /> Clear identity</span><span><MessageCircle size={15} /> Useful conversation</span><span><Mail size={15} /> Consistent reach</span></div></div>
  </div>;
}

function FinanceVisual() {
  return <div className="visual-art visual-art--finance">
    <div className="finance-summary"><span>FINANCIAL OVERVIEW</span><div><Wallet size={20} /><strong>Plan · Track · Report</strong></div><small>Budget, cash flow and performance</small></div>
    <div className="finance-chart-wrap"><div className="finance-chart-label"><span>Income and operating costs</span><span><i /> Income <i /> Costs</span></div><div className="finance-chart" aria-hidden="true"><div className="finance-axis"><span /><span /><span /><span /></div><div className="finance-bars"><i style={{ height: "42%" }} /><i style={{ height: "60%" }} /><i style={{ height: "51%" }} /><i style={{ height: "76%" }} /><i style={{ height: "66%" }} /><i style={{ height: "90%" }} /></div><svg className="finance-line" viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 68 C22 77 30 44 48 57 S78 72 95 42 S127 58 144 34 S178 48 192 23 S222 31 240 12" /><circle cx="48" cy="57" r="3" /><circle cx="95" cy="42" r="3" /><circle cx="144" cy="34" r="3" /><circle cx="192" cy="23" r="3" /></svg></div><div className="finance-chart-periods"><span>Period 01</span><span>Period 02</span><span>Period 03</span><span>Period 04</span><span>Period 05</span><span>Period 06</span></div></div>
    <div className="finance-reports"><span><FileText size={15} /> Accounts</span><span><TrendingUp size={15} /> Cash flow</span><span>₹ <b>Planning</b></span></div>
  </div>;
}

function SalesVisual() {
  return <div className="visual-art visual-art--sales">
    <div className="sales-conversation"><div className="sales-person"><span className="sales-avatar">C</span><span>Customer conversation</span></div><div className="sales-message sales-message--customer"><MessageCircle size={16} /><span>Tell me more about how this works.</span></div><div className="sales-message sales-message--team"><span>Let’s find the right next step.</span><ArrowRight size={15} /></div><div className="sales-followup"><Mail size={15} /><span>Clear follow-up, recorded in the pipeline</span></div></div>
    <div className="sales-pipeline"><div className="sales-pipeline-title"><Network size={17} /> From lead to relationship</div><div className="sales-pipeline-steps"><span>Lead</span><i /><span>Discuss</span><i /><span>Next step</span></div></div>
  </div>;
}

function PeopleVisual() {
  return <div className="visual-art visual-art--people">
    <div className="people-core"><Users size={22} /><strong>People and delivery</strong></div>
    <div className="people-branches" aria-hidden="true"><i /><i /><i /></div>
    <div className="people-roles"><article><span>01</span><Building2 size={18} /><strong>Clear roles</strong><small>Ownership and team structure</small></article><article><span>02</span><Workflow size={18} /><strong>Useful processes</strong><small>Workflows that support delivery</small></article><article><span>03</span><Users size={18} /><strong>Team support</strong><small>People aligned to the work</small></article></div>
  </div>;
}

function GrowthVisual() {
  return <div className="visual-art visual-art--growth">
    <div className="growth-route" aria-hidden="true"><div /><div /><div /><svg viewBox="0 0 320 120" preserveAspectRatio="none"><path d="M8 103 C56 98 63 78 106 82 S157 56 197 60 S254 23 311 14" /><path d="M300 13h12v12" /></svg></div>
    <div className="growth-stages"><article><span>01</span><Target size={19} /><strong>Review</strong><small>Understand the current state</small></article><article><span>02</span><Layers size={19} /><strong>Prioritise</strong><small>Choose the work that matters</small></article><article><span>03</span><TrendingUp size={19} /><strong>Improve</strong><small>Build and adapt over time</small></article></div>
  </div>;
}

export function CapabilityVisual({ slug }: VisualProps) {
  const title = titles[slug];
  if (!title) return null;

  const visuals: Record<string, ReactNode> = {
    "business-foundation": <StrategyVisual />,
    technology: <TechnologyVisual />,
    "branding-marketing": <BrandingVisual />,
    finance: <FinanceVisual />,
    sales: <SalesVisual />,
    "people-operations": <PeopleVisual />,
    growth: <GrowthVisual />,
  };

  return <div className={`capability-visual capability-visual--${slug}`} role="img" aria-label={title}>
    <div className="capability-visual-heading"><span>NEXALIFT / CAPABILITY</span><strong>{title}</strong></div>
    {visuals[slug]}
  </div>;
}
