import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, Car, Bed, Droplets, Shield, Sparkles, Quote, Trophy, CalendarDays, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import VenueCard from "@/components/VenueCard";
import PageBadge from "@/components/PageBadge";
import heroImage from "@/assets/hero-wedding.jpg";
import outdoorVenue from "@/assets/outdoor-venue.jpg";
import conferenceHall from "@/assets/conference-hall.jpg";

const Home = () => {
  const features = [
    { icon: Zap, title: "24/7 Power", description: "Uninterrupted power supply for your entire event" },
    { icon: Car, title: "Secure Parking", description: "Ample parking space with 24/7 security" },
    { icon: Bed, title: "Resting Room", description: "Comfortable rest areas for your guests" },
    { icon: Droplets, title: "Reliable Water", description: "Consistent water supply throughout" },
    { icon: Shield, title: "Top Security", description: "Professional security personnel on-site" },
    { icon: Sparkles, title: "Premium Service", description: "World-class hospitality and attention" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      event: "Wedding Reception",
      text: "APT Centre made our wedding day absolutely perfect. The venue was stunning, and the service was impeccable!",
    },
    {
      name: "David Mabior",
      event: "Corporate Conference",
      text: "Professional setup, reliable facilities, and excellent support staff. Our conference was a huge success!",
    },
    {
      name: "Mary Akech",
      event: "Birthday Celebration",
      text: "Beautiful venue with amazing amenities. Our guests were thoroughly impressed!",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury event venue"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <PageBadge icon={Trophy} message="South Sudan's Premier Events Venue Since 2013" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading font-bold text-5xl md:text-7xl mb-6 text-gradient-gold"
          >
            Where Every Event Becomes a Masterpiece
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-ivory"
          >
            Experience luxury event hosting with world-class facilities, unmatched reliability, and personalized service that transforms your special occasions into unforgettable memories
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/booking">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 gold-glow text-lg px-8"
              >
                <CalendarDays size={20} className="mr-2" />
                Book a Venue
              </Button>
            </Link>
            <Link to="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="border-ivory text-ivory hover:bg-ivory hover:text-background text-lg px-8"
              >
                <Camera size={20} className="mr-2" />
                View Gallery
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Why Choose <span className="text-gradient-gold">APT Centre</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover why South Sudan's most discerning clients choose APT Centre for their most important celebrations, corporate events, and milestone gatherings
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Venues Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Our <span className="text-gradient-gold">Venues</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              From intimate gatherings to grand celebrations, our versatile venues combine sophisticated design with practical functionality to create the perfect backdrop for your special occasion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <VenueCard
              image={heroImage}
              title="Grand Wedding Hall"
              capacity="Up to 800 guests"
              eventTypes={["Weddings", "Galas", "Receptions"]}
              delay={0}
            />
            <VenueCard
              image={conferenceHall}
              title="Executive Conference Hall"
              capacity="Up to 300 guests"
              eventTypes={["Corporate", "Conferences", "Meetings"]}
              delay={0.1}
            />
            <VenueCard
              image={outdoorVenue}
              title="Elegant Outdoor Garden"
              capacity="Up to 500 guests"
              eventTypes={["Outdoor Events", "Garden Parties", "Ceremonies"]}
              delay={0.2}
            />
          </div>

          <div className="text-center mt-12">
            <Link to="/venues">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Venues
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              What Our <span className="text-gradient-gold">Clients Say</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Hear from our satisfied clients who have experienced the APT Centre difference firsthand, from flawless wedding receptions to successful corporate conferences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-xl"
              >
                <div className="text-primary mb-4">
                  <Quote size={32} className="opacity-60" />
                </div>
                <p className="text-muted-foreground mb-6">{testimonial.text}</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
