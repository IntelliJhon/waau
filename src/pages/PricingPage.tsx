import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const PricingPage = () => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="pt-20">
                <Pricing />
            </div>
            <CTA />
            <Footer />
        </div>
    );
};

export default PricingPage;
