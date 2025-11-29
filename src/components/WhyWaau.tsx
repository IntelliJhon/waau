import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Unmatched Reliability",
    description: "99.9% uptime guarantee with redundant infrastructure and 24/7 monitoring"
  },
  {
    title: "Smart Automation",
    description: "AI-powered workflows that learn and adapt to your business needs"
  },
  {
    title: "Full Compliance",
    description: "GDPR, SOC 2, and WhatsApp Business API policy compliant"
  },
  {
    title: "Seamless Collaboration",
    description: "Built-in tools for teams to work together efficiently"
  },
  {
    title: "Real-Time Analytics",
    description: "Actionable insights with live dashboards and custom reports"
  },
  {
    title: "Dedicated Support",
    description: "Expert support team available whenever you need assistance"
  }
];

const WhyWaau = () => {
  return (
    <section id="why-waau" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-waau-green/5 rounded-full blur-3xl pointer-events-none animate-pulse-soft"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
              Why Choose <span className="text-gradient">Waau Panel</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Join thousands of businesses that trust Waau Panel to power their WhatsApp operations. We combine cutting-edge technology with exceptional service to help you succeed.
            </p>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors group animate-fade-in-up"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'forwards'
                  }}
                >
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-waau-green group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 group-hover:text-waau-green transition-colors">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats Card */}
          <div className="relative animate-float">
            <div className="glass-panel p-8 rounded-3xl">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Active Businesses</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient mb-2">50M+</div>
                  <div className="text-sm text-muted-foreground">Messages Sent</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient mb-2">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-waau-green to-waau-blue border-2 border-background"></div>
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span key={i} className="text-yellow-400">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground italic">
                  "Waau Panel transformed our customer service. Response times down 80%, satisfaction up 95%."
                </p>
                <p className="text-sm font-semibold mt-2">— Sarah Chen, Operations Director</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWaau;
