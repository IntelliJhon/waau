import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useModal } from "@/context/ModalContext";

const CTA = () => {
  const { openModal } = useModal();

  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-background">
      {/* Elegant Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-waau-green/5 via-transparent to-waau-blue/5"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-waau-green/10 rounded-full blur-3xl animate-pulse-soft"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-waau-blue/10 rounded-full blur-3xl animate-pulse-soft delay-1000"></div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v1H0zM0 0v100h1V0z' fill='%23000000'/%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Headline */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black mb-8 leading-[1.1]">
            Ready to Transform Your<br />
            <span className="text-gradient">
              WhatsApp Business?
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Join thousands of businesses already using Waau Panel to automate, engage, and grow.
            <span className="text-foreground font-medium"> Start your free trial today</span>—no credit card required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <Button
              size="lg"
              onClick={openModal}
              className="bg-gradient-to-r from-waau-green to-waau-blue hover:opacity-90 text-white text-lg font-bold px-12 py-7 shadow-lg hover:shadow-waau-green/25 hover:scale-105 transition-all duration-300 group rounded-full border-0"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              onClick={openModal}
              className="bg-background/50 hover:bg-background/80 backdrop-blur-sm text-foreground border-2 border-border hover:border-waau-green/50 text-lg font-bold px-12 py-7 rounded-full transition-all duration-300 hover:scale-105"
            >
              Schedule a Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="w-5 h-5 text-waau-green" />
              <span className="font-medium">Free 14-day trial</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="w-5 h-5 text-waau-green" />
              <span className="font-medium">No credit card required</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="w-5 h-5 text-waau-green" />
              <span className="font-medium">Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default CTA;