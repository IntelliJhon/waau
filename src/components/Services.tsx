import {
  MessageSquare,
  Activity,
  FileText,
  QrCode,
  Zap,
  BarChart3,
  Bot,
  Users,
  Database,
  Workflow,
  ShoppingCart,
  FileCheck,
  MessageCircle,
  Gift,
  CreditCard,
  Image,
  Calendar,
  Layers
} from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Unified Business Platform",
    description: "All-in-one workspace for managing your entire WhatsApp business operations seamlessly."
  },
  {
    icon: MessageSquare,
    title: "WhatsApp API & Channel Management",
    description: "Connect, manage, and scale multiple WhatsApp business accounts from a single dashboard."
  },
  {
    icon: Activity,
    title: "Number Health & Messaging Insights",
    description: "Real-time monitoring of number quality scores, delivery rates, and messaging health."
  },
  {
    icon: FileText,
    title: "Template Management Studio",
    description: "Create, manage, and optimize WhatsApp message templates with an intuitive editor."
  },
  {
    icon: QrCode,
    title: "Dynamic QR Code System",
    description: "Generate trackable QR codes for campaigns, customer onboarding, and engagement."
  },
  {
    icon: Zap,
    title: "Conversation Automation Engine",
    description: "Automate customer conversations with intelligent routing and response systems."
  },
  {
    icon: BarChart3,
    title: "Billing & Conversation Analytics",
    description: "Track conversation costs, usage metrics, and ROI with detailed analytics dashboards."
  },
  {
    icon: Bot,
    title: "Drag-and-Drop Bot Builder",
    description: "Build sophisticated chatbots without code using our visual flow builder."
  },
  {
    icon: Users,
    title: "Multi-Agent Shared Inbox",
    description: "Collaborate with your team using a unified inbox with smart conversation assignment."
  },
  {
    icon: Database,
    title: "Customer CRM Hub",
    description: "Manage customer data, interactions, and lifecycle in a centralized CRM system."
  },
  {
    icon: Workflow,
    title: "Workflow Automation Builder",
    description: "Create powerful automation workflows to streamline repetitive business processes."
  },
  {
    icon: ShoppingCart,
    title: "Ecommerce Integration Suite",
    description: "Connect your online store and manage orders, inventory, and customer service."
  },
  {
    icon: FileCheck,
    title: "WhatsApp Native Forms",
    description: "Collect customer information with interactive forms directly in WhatsApp."
  },
  {
    icon: MessageCircle,
    title: "Web Chat Widget",
    description: "Add WhatsApp chat widget to your website for instant customer engagement."
  },
  {
    icon: Gift,
    title: "Rewards & Loyalty System",
    description: "Build customer loyalty with points, rewards, and personalized incentive programs."
  },
  {
    icon: CreditCard,
    title: "WhatsApp Payment Gateway",
    description: "Accept payments securely through WhatsApp with integrated payment processing."
  },
  {
    icon: Image,
    title: "Dynamic Media Generator",
    description: "Create personalized images, videos, and rich media content at scale."
  },
  {
    icon: Calendar,
    title: "Smart Booking & Scheduling",
    description: "Enable customers to book appointments and schedule services via WhatsApp."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-waau-green/5 rounded-full blur-3xl animate-pulse-soft"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-waau-blue/5 rounded-full blur-3xl animate-pulse-soft delay-1000"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 mb-6">
            <Layers className="w-4 h-4 text-waau-green" />
            <span className="text-sm font-semibold text-foreground/80">COMPLETE SOLUTION</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 leading-tight">
            Powerful Features for <br /><span className="text-gradient">Every Business Need</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From automation to analytics, everything you need to scale your WhatsApp business operations
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative"
                style={{
                  animationDelay: `${index * 0.05}s`
                }}
              >
                {/* Card */}
                {/* Card */}
                <div className="relative h-full p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-waau-green/50 transition-all duration-500 hover-card-effect group-hover:bg-card/80 animate-fade-in-up overflow-hidden"
                  style={{ animationFillMode: 'forwards' }}>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-waau-green via-transparent to-waau-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ padding: '1px', zIndex: -1 }}>
                    <div className="w-full h-full bg-card rounded-3xl"></div>
                  </div>

                  {/* Top Gradient Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl bg-gradient-to-r from-waau-green to-waau-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_20px_rgba(0,230,153,0.5)]"></div>

                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/50 border border-border/50 group-hover:scale-110 group-hover:border-waau-green/30 transition-all duration-300">
                      <Icon className="w-8 h-8 text-waau-green group-hover:scale-110 transition-transform" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-waau-green transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
