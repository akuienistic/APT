import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import PageBadge from "@/components/PageBadge";
import { Calendar, Users, MapPin, CalendarDays } from "lucide-react";
import heroImage from "@/assets/hero-wedding.jpg";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  eventType: z.string().min(1, "Please select an event type"),
  venueType: z.string().min(1, "Please select a venue type"),
  date: z.string().min(1, "Please select a date"),
  guests: z.string().min(1, "Please enter number of guests"),
  message: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

const Booking = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log("Booking submitted:", data);
    
    toast({
      title: "Booking Request Received!",
      description: "We'll contact you shortly to confirm your booking.",
    });

    reset();
    setIsSubmitting(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Book Your Event"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <PageBadge icon={CalendarDays} message="Reserve Your Perfect Event Space Today" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-5xl md:text-6xl mb-4 text-gradient-gold"
          >
            Book Your Event
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-ivory"
          >
            Secure your preferred date and venue with our simple booking process, and let our experienced team handle every detail to ensure your event exceeds all expectations
          </motion.p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect p-8 rounded-2xl"
            >
              <h2 className="font-heading font-bold text-3xl mb-6">
                Booking <span className="text-gradient-gold">Details</span>
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input
                    {...register("fullName")}
                    placeholder="Your full name"
                    className="bg-input border-border"
                  />
                  {errors.fullName && (
                    <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      {...register("email")}
                      type="email"
                      placeholder="your@email.com"
                      className="bg-input border-border"
                    />
                    {errors.email && (
                      <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone *</label>
                    <Input
                      {...register("phone")}
                      type="tel"
                      placeholder="+211 XXX XXX XXX"
                      className="bg-input border-border"
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Event Type *</label>
                    <Select onValueChange={(value) => setValue("eventType", value)}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="corporate">Corporate Event</SelectItem>
                        <SelectItem value="conference">Conference</SelectItem>
                        <SelectItem value="birthday">Birthday Party</SelectItem>
                        <SelectItem value="baby-shower">Baby Shower</SelectItem>
                        <SelectItem value="ceremony">Official Ceremony</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.eventType && (
                      <p className="text-destructive text-sm mt-1">{errors.eventType.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Venue Type *</label>
                    <Select onValueChange={(value) => setValue("venueType", value)}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Select venue" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="indoor">Indoor Hall</SelectItem>
                        <SelectItem value="outdoor">Outdoor Garden</SelectItem>
                        <SelectItem value="conference">Conference Room</SelectItem>
                        <SelectItem value="vip">VIP Suite</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.venueType && (
                      <p className="text-destructive text-sm mt-1">{errors.venueType.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Date *</label>
                    <Input
                      {...register("date")}
                      type="date"
                      className="bg-input border-border"
                    />
                    {errors.date && (
                      <p className="text-destructive text-sm mt-1">{errors.date.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Number of Guests *</label>
                    <Input
                      {...register("guests")}
                      type="number"
                      placeholder="e.g., 200"
                      className="bg-input border-border"
                    />
                    {errors.guests && (
                      <p className="text-destructive text-sm mt-1">{errors.guests.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Additional Notes</label>
                  <Textarea
                    {...register("message")}
                    placeholder="Tell us more about your event..."
                    rows={4}
                    className="bg-input border-border"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gold-glow text-lg py-6"
                >
                  {isSubmitting ? "Submitting..." : "Submit Booking Request"}
                </Button>
              </form>
            </motion.div>

            {/* Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="glass-effect p-8 rounded-2xl">
                <h3 className="font-heading font-bold text-2xl mb-6">Why Book With Us?</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Calendar className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Flexible Scheduling</h4>
                      <p className="text-muted-foreground text-sm">
                        We work around your timeline to ensure your event is perfectly scheduled
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Users className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Dedicated Support</h4>
                      <p className="text-muted-foreground text-sm">
                        Our event coordinators guide you through every step of the planning process
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Prime Location</h4>
                      <p className="text-muted-foreground text-sm">
                        Easily accessible venue with ample parking and top security
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-2xl">
                <h3 className="font-heading font-bold text-2xl mb-4">Next Steps</h3>
                <ol className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <p className="text-muted-foreground">
                      Submit your booking request with all required details
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <p className="text-muted-foreground">
                      Our team will contact you within 24 hours to discuss details
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <p className="text-muted-foreground">
                      Schedule a venue tour and finalize your booking
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      4
                    </span>
                    <p className="text-muted-foreground">
                      Relax and enjoy your perfectly planned event!
                    </p>
                  </li>
                </ol>
              </div>

              <div className="glass-effect p-8 rounded-2xl bg-primary/10">
                <h3 className="font-heading font-bold text-xl mb-2">Need Immediate Assistance?</h3>
                <p className="text-muted-foreground mb-4">
                  Contact us directly for urgent bookings or questions
                </p>
                <div className="space-y-2 text-sm">
                  <p>📞 Phone: +211 XXX XXX XXX</p>
                  <p>📧 Email: bookings@aptcentre.com</p>
                  <p>💬 WhatsApp: Click the button below</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Booking;
