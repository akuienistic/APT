import { motion } from "framer-motion";
import { Award, Users, Calendar, Heart, BookOpen } from "lucide-react";
import PageBadge from "@/components/PageBadge";
import heroImage from "@/assets/hero-wedding.jpg";
import outdoorVenue from "@/assets/outdoor-venue.jpg";
import conferenceHall from "@/assets/conference-hall.jpg";
import birthdaySetup from "@/assets/birthday-setup.jpg";

const About = () => {
  const stats = [
    { icon: Calendar, value: "500+", label: "Events Hosted" },
    { icon: Users, value: "50,000+", label: "Happy Guests" },
    { icon: Award, value: "10+", label: "Years Experience" },
    { icon: Heart, value: "100%", label: "Satisfaction Rate" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="About APT Centre"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <PageBadge icon={BookOpen} message="Discover Our Story & Excellence" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-5xl md:text-6xl mb-4 text-gradient-gold"
          >
            About APT Centre
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-ivory max-w-2xl mx-auto"
          >
            For over a decade, we've been crafting extraordinary experiences and setting the standard for luxury event hosting in South Sudan, creating cherished memories that last a lifetime
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading font-bold text-4xl mb-6">
                Our <span className="text-gradient-gold">Story</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                At APT Centre, we believe every celebration deserves a world-class setting. Since our
                establishment, we have been South Sudan's premier destination for hosting life's most
                significant moments.
              </p>
              <p className="text-muted-foreground text-lg mb-6">
                Our state-of-the-art facilities, combined with unwavering commitment to excellence,
                have made us the first choice for weddings, corporate events, conferences, and special
                celebrations across the region.
              </p>
              <p className="text-muted-foreground text-lg">
                With 24/7 power, secure parking, reliable water supply, and top-tier security, we
                provide an unforgettable atmosphere where every detail is perfected to create lasting
                memories.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src={outdoorVenue}
                alt="Outdoor venue"
                className="rounded-xl w-full h-64 object-cover luxury-shadow"
              />
              <img
                src={conferenceHall}
                alt="Conference hall"
                className="rounded-xl w-full h-64 object-cover luxury-shadow mt-8"
              />
              <img
                src={birthdaySetup}
                alt="Birthday setup"
                className="rounded-xl w-full h-64 object-cover luxury-shadow"
              />
              <img
                src={heroImage}
                alt="Wedding hall"
                className="rounded-xl w-full h-64 object-cover luxury-shadow mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Our <span className="text-gradient-gold">Impact</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Concrete achievements that demonstrate our unwavering commitment to delivering exceptional events and creating lasting memories for our clients
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-xl text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary" size={32} />
                </div>
                <div className="text-4xl font-heading font-bold text-gradient-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              What Sets <span className="text-gradient-gold">Us Apart</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                title: "Uninterrupted Power Supply",
                description:
                  "Our 24/7 power guarantee ensures your event runs smoothly from start to finish, with no interruptions.",
              },
              {
                title: "Premium Security",
                description:
                  "Professional security personnel and comprehensive safety measures provide peace of mind for you and your guests.",
              },
              {
                title: "Flexible Spaces",
                description:
                  "From intimate gatherings to grand celebrations, our versatile venues adapt to your specific needs.",
              },
              {
                title: "Complete Amenities",
                description:
                  "Resting rooms, reliable water supply, ample parking, and modern facilities ensure maximum comfort.",
              },
              {
                title: "Exceptional Service",
                description:
                  "Our dedicated team goes above and beyond to make your event truly memorable.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-6 rounded-xl"
              >
                <h3 className="font-heading font-semibold text-2xl mb-3 text-primary">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
