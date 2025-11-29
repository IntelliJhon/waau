import { useState } from "react";
import { Check, X, Info, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const plans = [
    {
        name: "Starter",
        monthlyPrice: 699,
        description: "For small businesses just getting started.",
        features: [
            "Email-only support",
            "Response Time: 48 hours",
            "Mon–Fri (10 AM – 5 PM)",
            "3 support queries/month",
            "Broadcasting only",
            "One-time training",
            "500 free messages",
        ],
        highlight: false,
        color: "bg-gray-100 text-gray-900",
        btnColor: "bg-white text-foreground border-2 border-primary hover:bg-gray-50",
    },
    {
        name: "Builder",
        monthlyPrice: 999,
        description: "For growing teams needing more support.",
        features: [
            "Email + WhatsApp support",
            "Response Time: 24 hours",
            "Mon–Sat (10 AM – 6 PM)",
            "5 support queries/month",
            "Basic bot setup",
            "Bulk messaging",
            "Faster turnaround",
        ],
        highlight: true,
        tag: "MOST POPULAR",
        color: "bg-waau-green text-white",
        btnColor: "bg-waau-green text-white hover:bg-waau-green/90",
    },
    {
        name: "Pro",
        monthlyPrice: 2999,
        description: "For scaling businesses with automation needs.",
        features: [
            "Priority WhatsApp + Email",
            "Monthly Teams Review",
            "Response Time: Same day",
            "Mon–Sat (9 AM – 7 PM)",
            "10+ support queries/month",
            "Up to 5 bots",
            "API integration",
            "Google Sheets integration",
        ],
        highlight: false,
        color: "bg-blue-50 text-blue-900",
        btnColor: "bg-waau-blue text-white hover:bg-waau-blue/90",
    },
    {
        name: "Elite",
        monthlyPrice: 4999,
        description: "For established businesses requiring dedicated support.",
        features: [
            "Dedicated WhatsApp + Email + Phone",
            "2 Monthly Teams Reviews",
            "Response Time: 2–4 hours",
            "Mon–Sat (9 AM – 9 PM)",
            "Unlimited support queries",
            "Dedicated account manager",
            "Full eCommerce automation",
            "Emergency holiday support",
        ],
        highlight: false,
        color: "bg-purple-50 text-purple-900",
        btnColor: "bg-purple-600 text-white hover:bg-purple-700",
    },
    {
        name: "Titan",
        monthlyPrice: 9999,
        description: "For enterprises needing 24/7 mission-critical support.",
        features: [
            "24×7 Dedicated Support",
            "Response Time: Within 1 hour",
            "24/7 – 365 days availability",
            "Unlimited support queries",
            "4 Monthly Reviews",
            "AI responses & Multi-agent",
            "CRM/ERP integrations",
            "SLA 1 hour guarantee",
        ],
        highlight: false,
        color: "bg-slate-900 text-white",
        btnColor: "bg-slate-800 text-white hover:bg-slate-700",
    },
];

const featureComparison = [
    {
        category: "Support & Availability",
        items: [
            { name: "Support Channels", starter: "Email", builder: "Email + WhatsApp", pro: "Priority WA + Email", elite: "Dedicated WA + Email + Phone", titan: "24×7 Dedicated All Channels" },
            { name: "Response Time", starter: "48 hours", builder: "24 hours", pro: "Same business day", elite: "2–4 hours", titan: "Within 1 hour" },
            { name: "Availability", starter: "Mon–Fri (10-5)", builder: "Mon–Sat (10-6)", pro: "Mon–Sat (9-7)", elite: "Mon–Sat (9-9)", titan: "24/7 – 365 days" },
            { name: "Support Limit", starter: "3 queries/mo", builder: "5 queries/mo", pro: "10+ queries/mo", elite: "Unlimited", titan: "Unlimited" },
        ],
    },
    {
        category: "Features & Automation",
        items: [
            { name: "Broadcasting", starter: true, builder: true, pro: true, elite: true, titan: true },
            { name: "Bot Setup", starter: false, builder: "Basic", pro: "Up to 5 bots", elite: "Full Automation", titan: "AI & Multilingual" },
            { name: "Integrations", starter: false, builder: false, pro: "API, Google Sheets", elite: "eCommerce", titan: "CRM/ERP, Custom" },
            { name: "Account Manager", starter: false, builder: false, pro: false, elite: true, titan: "Dedicated + Proactive" },
            { name: "Reviews", starter: false, builder: false, pro: "Monthly", elite: "2x Monthly", titan: "4x Monthly" },
        ],
    },
];

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(true);
    const [showComparison, setShowComparison] = useState(false);

    const calculatePrice = (monthlyPrice: number) => {
        if (isAnnual) {
            // 20% discount for annual
            return Math.round(monthlyPrice * 0.8);
        }
        return monthlyPrice;
    };

    return (
        <section id="pricing" className="py-24 bg-secondary/20 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
                        Simple, Transparent <span className="text-gradient">Pricing</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Choose the perfect plan for your business needs. No hidden fees.
                    </p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center gap-4 mb-12">
                        <span className={`text-lg font-medium ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                            Monthly
                        </span>
                        <Switch
                            checked={isAnnual}
                            onCheckedChange={setIsAnnual}
                            className="data-[state=checked]:bg-waau-green"
                        />
                        <span className={`text-lg font-medium ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                            Annual
                        </span>
                        <Badge variant="secondary" className="bg-waau-green/10 text-waau-green border-waau-green/20 ml-2">
                            Save 20%
                        </Badge>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-20">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-3xl p-6 bg-card border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col ${plan.highlight ? "border-waau-green shadow-lg ring-1 ring-waau-green/20" : "border-border/50"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-waau-green text-white px-4 py-1 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                                    {plan.tag}
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                <p className="text-sm text-muted-foreground min-h-[40px]">{plan.description}</p>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-bold">₹{calculatePrice(plan.monthlyPrice)}</span>
                                    <span className="text-muted-foreground">/mo</span>
                                </div>
                                {isAnnual && (
                                    <p className="text-xs text-waau-green mt-1 font-medium">
                                        Billed annually (₹{calculatePrice(plan.monthlyPrice) * 12}/yr)
                                    </p>
                                )}
                            </div>

                            <Button className={`w-full mb-8 rounded-xl font-bold ${plan.btnColor}`}>
                                Get Started
                            </Button>

                            <div className="space-y-4 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm">
                                        <Check className="w-4 h-4 text-waau-green mt-0.5 flex-shrink-0" />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comparison Table Toggle */}
                <div className="text-center mb-12">
                    <Button
                        variant="outline"
                        onClick={() => setShowComparison(!showComparison)}
                        className="gap-2 rounded-full px-8 py-6 text-lg border-waau-green/20 hover:bg-waau-green/5 hover:text-waau-green"
                    >
                        {showComparison ? "Hide Feature Comparison" : "Compare All Features"}
                        {showComparison ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </Button>
                </div>

                {/* Comparison Table */}
                {showComparison && (
                    <div className="overflow-x-auto animate-fade-in-up">
                        <div className="min-w-[1000px] bg-card rounded-3xl border border-border/50 overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-secondary/50">
                                        <th className="p-6 text-left text-lg font-bold">Features</th>
                                        {plans.map((plan, i) => (
                                            <th key={i} className="p-6 text-center text-lg font-bold min-w-[150px]">
                                                {plan.name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {featureComparison.map((category, catIndex) => (
                                        <>
                                            <tr key={`cat-${catIndex}`} className="bg-secondary/20">
                                                <td colSpan={6} className="p-4 px-6 font-bold text-muted-foreground uppercase text-xs tracking-wider">
                                                    {category.category}
                                                </td>
                                            </tr>
                                            {category.items.map((item, itemIndex) => (
                                                <tr key={`item-${itemIndex}`} className="border-t border-border/50 hover:bg-secondary/10 transition-colors">
                                                    <td className="p-6 font-medium text-foreground/80">
                                                        <div className="flex items-center gap-2">
                                                            {item.name}
                                                            <TooltipProvider>
                                                                <Tooltip>
                                                                    <TooltipTrigger>
                                                                        <Info className="w-4 h-4 text-muted-foreground/50 hover:text-muted-foreground" />
                                                                    </TooltipTrigger>
                                                                    <TooltipContent>
                                                                        <p>Details about {item.name}</p>
                                                                    </TooltipContent>
                                                                </Tooltip>
                                                            </TooltipProvider>
                                                        </div>
                                                    </td>
                                                    {plans.map((plan, planIndex) => {
                                                        const planKey = plan.name.toLowerCase() as keyof typeof item;
                                                        const value = item[planKey];
                                                        return (
                                                            <td key={planIndex} className="p-6 text-center text-sm text-muted-foreground">
                                                                {value === true ? (
                                                                    <div className="flex justify-center">
                                                                        <div className="w-6 h-6 rounded-full bg-waau-green/10 flex items-center justify-center">
                                                                            <Check className="w-4 h-4 text-waau-green" />
                                                                        </div>
                                                                    </div>
                                                                ) : value === false ? (
                                                                    <div className="flex justify-center">
                                                                        <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center">
                                                                            <X className="w-4 h-4 text-red-500" />
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <span className="font-medium text-foreground">{value}</span>
                                                                )}
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))}
                                        </>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Pricing;
