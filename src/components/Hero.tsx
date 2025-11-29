import { Button } from "@/components/ui/button";
import { ArrowRight, Star, CheckCircle } from "lucide-react";
import { useModal } from "@/context/ModalContext";

const Hero = () => {
  const { openModal } = useModal();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-waau-green/30 rounded-full blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-waau-blue/30 rounded-full blur-[120px] animate-pulse-soft delay-1000" />
        <div className="absolute top-[40%] left-[40%] w-[40%] h-[40%] bg-waau-green/10 rounded-full blur-[100px] animate-pulse-soft delay-500" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black mb-8 leading-tight tracking-tight animate-fade-in-up flex flex-col items-center gap-2 sm:gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <span>The #1</span>
              <span className="bg-waau-green text-black px-2 sm:px-4 py-0 sm:py-1 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-1 transition-transform duration-200">
                WhatsApp
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <span className="bg-waau-green text-black px-2 sm:px-4 py-0 sm:py-1 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-1 transition-transform duration-200">
                growth
              </span>
              <span>platform</span>
            </div>
          </h1>

          {/* Subheadline */}
          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            From the first marketing touchpoint through the sales cycle to ongoing customer success, Wati drives faster ROI with an easy-to-use, scalable AI-native platform.
          </p>

          {/* CTA Buttons */}
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up delay-300">
            <Button
              size="lg"
              variant="outline"
              onClick={openModal}
              className="h-14 px-8 text-lg border-2 border-black text-black hover:bg-gray-100 transition-all duration-300 rounded-lg"
            >
              Book a Demo
            </Button>
            <Button
              size="lg"
              onClick={openModal}
              className="h-14 px-8 text-lg bg-waau-green text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all duration-200 rounded-lg group"
            >
              Try for Free
            </Button>
          </div>

          {/* Trust Indicators */}
          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 animate-fade-in-up delay-500">
            <div className="bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full border border-border/50 shadow-sm">
              <span className="text-sm font-medium text-foreground">Trusted by 14,000+ businesses worldwide</span>
            </div>

            <div className="bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full border border-border/50 shadow-sm flex items-center gap-2">
              <div className="w-6 h-6 bg-[#FF492C] rounded flex items-center justify-center text-white font-bold text-xs">G2</div>
              <span className="text-sm font-medium text-foreground">4.75/5 on G2</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
