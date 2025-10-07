import { motion } from "framer-motion";
import VenueCard from "@/components/VenueCard";
import PageBadge from "@/components/PageBadge";
import { Mic, Utensils, Palette, Music, Building2 } from "lucide-react";
import heroImage from "@/assets/hero-wedding.jpg";
import outdoorVenue from "@/assets/outdoor-venue.jpg";
import conferenceHall from "@/assets/conference-hall.jpg";
import birthdaySetup from "@/assets/birthday-setup.jpg";

const Venues = () => {
  const venues = [
    {
      image: heroImage,
      title: "Grand Wedding Hall",
      capacity: "Up to 800 guests",
      eventTypes: ["Weddings", "Galas", "Receptions", "Ceremonies"],
    },
    {
      image: conferenceHall,
      title: "Executive Conference Hall",
      capacity: "Up to 300 guests",
      eventTypes: ["Corporate", "Conferences", "Meetings", "Seminars"],
    },
    {
      image: outdoorVenue,
      title: "Elegant Outdoor Garden",
      capacity: "Up to 500 guests",
      eventTypes: ["Outdoor Events", "Garden Parties", "Ceremonies", "Shows"],
    },
    {
      image: birthdaySetup,
      title: "Premium Celebration Suite",
      capacity: "Up to 200 guests",
      eventTypes: ["Birthdays", "Baby Showers", "Parties", "Anniversaries"],
    },
    {
      image: conferenceHall,
      title: "VIP Meeting Room",
      capacity: "Up to 50 guests",
      eventTypes: ["Business Meetings", "Boardrooms", "Private Events"],
    },
    {
      image: outdoorVenue,
      title: "Luxury Banquet Hall",
      capacity: "Up to 600 guests",
      eventTypes: ["Large Events", "Dinners", "Awards", "Galas"],
    },
  ];

  const services = [
    {
      icon: Mic,
      title: "Professional PA System",
      description: "State-of-the-art sound equipment for crystal clear audio",
    },
    {
      icon: Utensils,
      title: "Premium Catering",
      description: "Exquisite cuisine prepared by our expert culinary team",
    },
    {
      icon: Palette,
      title: "Event Decoration",
      description: "Custom décor services to match your vision perfectly",
    },
    {
      icon: Music,
      title: "Stage & Lighting",
      description: "Professional staging with dynamic lighting setups",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src={outdoorVenue}
            alt="Venues"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <PageBadge icon={Building2} message="Explore Our Premium Event Spaces" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-5xl md:text-6xl mb-4 text-gradient-gold"
          >
            Our Venues
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-ivory max-w-2xl mx-auto"
          >
            Discover our collection of sophisticated venues, each meticulously designed to provide the perfect atmosphere for your wedding, corporate event, or special celebration
          </motion.p>
        </div>
      </section>

      {/* Venues Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Choose Your <span className="text-gradient-gold">Perfect Space</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you're planning an intimate boardroom meeting for 20 or a lavish wedding reception for 800 guests, our diverse portfolio ensures you'll find the perfect space that matches your vision and exceeds your expectations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {venues.map((venue, index) => (
              <VenueCard
                key={venue.title}
                image={venue.image}
                title={venue.title}
                capacity={venue.capacity}
                eventTypes={venue.eventTypes}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Additional <span className="text-gradient-gold">Services</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Enhance your event with our comprehensive range of professional services, from state-of-the-art audiovisual equipment to exquisite catering and bespoke décor solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-6 rounded-xl text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="text-primary" size={32} />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect p-12 rounded-2xl text-center max-w-4xl mx-auto luxury-shadow"
          >
            <h2 className="font-heading font-bold text-4xl mb-4">
              Ready to <span className="text-gradient-gold">Book Your Event?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Contact us today to discuss your event requirements and reserve your preferred venue
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 gold-glow"
                >
                  Book Now
                </motion.button>
              </a>
              <a href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 border border-border"
                >
                  Contact Us
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Venues;
