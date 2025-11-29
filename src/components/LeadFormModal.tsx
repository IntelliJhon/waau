import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useModal } from "@/context/ModalContext";
import { Loader2, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address"),
});

type FormData = z.infer<typeof formSchema>;

const LeadFormModal = () => {
    const { isOpen, closeModal } = useModal();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formsubmit.co/ajax/mail@waau.in", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: data.name,
                    phone: data.phone,
                    email: data.email,
                    _subject: `New Lead: ${data.name}`,
                    _template: "table"
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to send email');
            }

            console.log("Form submitted:", result);
            setIsSuccess(true);

            // Close modal after showing success message
            setTimeout(() => {
                closeModal();
                // Reset form state after modal closes
                setTimeout(() => {
                    setIsSuccess(false);
                    reset();
                }, 300);
            }, 2000);
        } catch (error) {
            console.error("Submission error:", error);
            alert("Failed to submit form. Please check your internet connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={closeModal}>
            <DialogContent className="sm:max-w-[425px] bg-background/95 backdrop-blur-xl border-border/50 shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-heading font-bold text-center">
                        {isSuccess ? "Success!" : "Get Started with Waau"}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {isSuccess
                            ? "We'll be in touch shortly."
                            : "Fill out the form below to start your journey."}
                    </DialogDescription>
                </DialogHeader>

                {isSuccess ? (
                    <div className="flex flex-col items-center justify-center py-8 animate-fade-in">
                        <div className="w-16 h-16 rounded-full bg-waau-green/10 flex items-center justify-center mb-4">
                            <CheckCircle2 className="w-8 h-8 text-waau-green" />
                        </div>
                        <p className="text-lg font-medium text-center mb-2">
                            Form submitted successfully!
                        </p>
                        <p className="text-sm text-muted-foreground text-center">
                            We will contact you soon.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                placeholder="John Doe"
                                {...register("name")}
                                className="bg-secondary/50 border-border/50 focus:border-waau-green/50 transition-colors"
                            />
                            {errors.name && (
                                <p className="text-sm text-destructive">{errors.name.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                                id="phone"
                                placeholder="+1 (555) 000-0000"
                                {...register("phone")}
                                className="bg-secondary/50 border-border/50 focus:border-waau-green/50 transition-colors"
                            />
                            {errors.phone && (
                                <p className="text-sm text-destructive">{errors.phone.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email ID</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                {...register("email")}
                                className="bg-secondary/50 border-border/50 focus:border-waau-green/50 transition-colors"
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email.message}</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-waau-green to-waau-blue hover:opacity-90 text-white font-bold py-6 rounded-xl shadow-lg hover:shadow-waau-green/25 transition-all duration-300"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                "Submit Request"
                            )}
                        </Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default LeadFormModal;
