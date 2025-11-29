import { Rocket, Shield, Users, TrendingUp, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Lightning Fast Performance",
    description: "Built for speed with optimized performance that scales from startups to enterprises. Handle millions of messages without breaking a sweat.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "Bank-level encryption, compliance, and data protection. SOC 2, GDPR compliant with end-to-end encryption for all communications.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Users,
    title: "Seamless Team Collaboration",
    description: "Work together effortlessly with role-based access, shared inboxes, real-time updates, and intelligent conversation routing.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: TrendingUp,
    title: "Infinitely Scalable",
    description: "Grow without limits on our infrastructure that handles millions of messages daily with 99.9% uptime guarantee and auto-scaling.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Zap,
    title: "AI-Powered Automation",
    description: "Smart workflows that learn and adapt. Automate repetitive tasks, route conversations intelligently, and provide instant responses.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Deploy worldwide with multi-region support, CDN acceleration, and localized data centers ensuring fast delivery everywhere.",
    color: "from-indigo-500 to-blue-500"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-32 bg-secondary/20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 mb-6">
            <span className="text-sm font-semibold text-foreground/80">WHY CHOOSE WAAU</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
            Built for <span className="text-gradient">Modern Businesses</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Everything your team needs to deliver exceptional customer experiences at scale
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Card */}
                <div className="relative h-full p-8 rounded-3xl bg-card border border-border/50 hover:border-waau-green/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationFillMode: 'forwards' }}>
                  {/* Gradient Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                  {/* Icon with Gradient Background */}
                  <div className="relative mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-foreground transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-4">
            Ready to experience the difference?
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-lg font-semibold text-waau-green hover:underline">
            Explore all features
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
