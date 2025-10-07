import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";

interface VenueCardProps {
  image: string;
  title: string;
  capacity: string;
  eventTypes: string[];
  delay?: number;
}

const VenueCard = ({ image, title, capacity, eventTypes, delay = 0 }: VenueCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass-effect rounded-xl overflow-hidden hover-lift luxury-shadow"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="font-heading font-bold text-2xl mb-2">{title}</h3>
        <div className="flex items-center text-muted-foreground mb-3">
          <Users size={18} className="mr-2" />
          <span>{capacity}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {eventTypes.map((type) => (
            <span
              key={type}
              className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full"
            >
              {type}
            </span>
          ))}
        </div>
        <Link to="/booking">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Inquire Now
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default VenueCard;
