import { MessageSquare } from "lucide-react";
import whatsappLogo from "@/assets/whatsapp-logo.png";

const leftIntegrations = [
    { name: "Razorpay", color: "#3395FF", slug: "razorpay" },
    { name: "Microsoft 360", color: "#EA4335", slug: "microsoft" },
    { name: "Google Sheets", color: "#34A853", slug: "googlesheets" },
    { name: "Slack", color: "#4A154B", slug: "slack" },
    { name: "Zoho Books", color: "#0091EA", slug: "zoho" },
    { name: "Google Drive", color: "#4285F4", slug: "googledrive" },
];

const rightIntegrations = [
    { name: "Airtable", color: "#F82B60", slug: "airtable" },
    { name: "Trello", color: "#0079BF", slug: "trello" },
    { name: "Notion", color: "#000000", slug: "notion" },
    { name: "Stripe", color: "#635BFF", slug: "stripe" },
    { name: "WooCommerce", color: "#96588A", slug: "woocommerce" },
    { name: "Shopify", color: "#96BF48", slug: "shopify" },
];

const Integrations = () => {
    return (
        <section className="py-12 sm:py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 sm:mb-6">
                        Connect Waau with your <br />
                        <span className="text-gradient">team's existing stack</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                        Connect your tools, connect your teams. With over 100 apps already available in our directory, your team's favourite tools are just a click away.
                    </p>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    {/* Central Hub - Desktop (Absolute) */}
                    <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                        <div className="w-24 h-24 bg-waau-green rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(0,230,153,0.4)] border-4 border-background relative overflow-hidden p-4">
                            <img src={whatsappLogo} alt="WhatsApp Logo" className="w-full h-full object-contain brightness-0 invert" />
                        </div>
                    </div>

                    {/* Central Hub - Mobile (Relative) */}
                    <div className="flex lg:hidden justify-center mb-8">
                        <div className="w-20 h-20 bg-waau-green rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,230,153,0.3)] border-4 border-background relative overflow-hidden p-3">
                            <img src={whatsappLogo} alt="WhatsApp Logo" className="w-full h-full object-contain brightness-0 invert" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:min-h-[600px]">
                        {/* Left Column */}
                        <div className="flex flex-col gap-4 sm:gap-0 justify-start sm:justify-between py-4 sm:py-12 z-10 order-2 lg:order-1">
                            {leftIntegrations.map((item, index) => (
                                <div key={index} className="flex items-center justify-start lg:justify-end gap-4 group">
                                    <span className="text-base sm:text-lg font-semibold text-foreground/80 group-hover:text-foreground transition-colors order-2 lg:order-1">
                                        {item.name}
                                    </span>
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-card border border-border/50 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 p-2.5 sm:p-3 order-1 lg:order-2">
                                        <img
                                            src={`https://cdn.simpleicons.org/${item.slug}/${item.color.replace('#', '')}`}
                                            alt={`${item.name} logo`}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                                e.currentTarget.parentElement!.innerText = item.name[0];
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Center Column (Lines) - Desktop Only */}
                        <div className="relative hidden lg:block order-2">
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
                                <defs>
                                    <linearGradient id="lineGradientLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#8B5CF6" />
                                        <stop offset="100%" stopColor="#00E699" />
                                    </linearGradient>
                                    <linearGradient id="lineGradientRight" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#00E699" />
                                        <stop offset="100%" stopColor="#8B5CF6" />
                                    </linearGradient>
                                </defs>

                                {/* Left Connections */}
                                {leftIntegrations.map((_, index) => {
                                    const y = 60 + (index * 95); // Approximate vertical positions matching the list
                                    const startY = y;
                                    const endY = 300; // Center Y
                                    return (
                                        <path
                                            key={`left-${index}`}
                                            d={`M 0,${startY} C 100,${startY} 100,${endY} 200,${endY}`}
                                            fill="none"
                                            stroke="url(#lineGradientLeft)"
                                            strokeWidth="2"
                                            className="opacity-60"
                                        />
                                    );
                                })}

                                {/* Right Connections */}
                                {rightIntegrations.map((_, index) => {
                                    const y = 60 + (index * 95);
                                    const startY = y;
                                    const endY = 300;
                                    return (
                                        <path
                                            key={`right-${index}`}
                                            d={`M 400,${startY} C 300,${startY} 300,${endY} 200,${endY}`}
                                            fill="none"
                                            stroke="url(#lineGradientRight)"
                                            strokeWidth="2"
                                            className="opacity-60"
                                        />
                                    );
                                })}
                            </svg>
                        </div>

                        {/* Right Column */}
                        <div className="flex flex-col gap-4 sm:gap-0 justify-start sm:justify-between py-4 sm:py-12 z-10 order-3">
                            {rightIntegrations.map((item, index) => (
                                <div key={index} className="flex items-center justify-start gap-4 group">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-card border border-border/50 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 p-2.5 sm:p-3">
                                        <img
                                            src={`https://cdn.simpleicons.org/${item.slug}/${item.color.replace('#', '')}`}
                                            alt={`${item.name} logo`}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                                e.currentTarget.parentElement!.innerText = item.name[0];
                                            }}
                                        />
                                    </div>
                                    <span className="text-base sm:text-lg font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
                                        {item.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Integrations;
