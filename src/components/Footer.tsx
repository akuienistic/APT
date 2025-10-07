import { Link } from "react-router-dom";
import { Facebook, Linkedin, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-gradient-gold mb-4">
              APT Centre
            </h3>
            <p className="text-muted-foreground mb-4">
              South Sudan's premier events venue for weddings, conferences, and celebrations.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/venues" className="text-muted-foreground hover:text-primary transition-colors">
                  Our Venues
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-muted-foreground hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-muted-foreground hover:text-primary transition-colors">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Event Types</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Weddings</li>
              <li>Corporate Events</li>
              <li>Conferences</li>
              <li>Birthday Parties</li>
              <li>Baby Showers</li>
              <li>Official Ceremonies</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-muted-foreground">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Juba, South Sudan</span>
              </li>
              <li className="flex items-center space-x-2 text-muted-foreground">
                <Phone size={18} />
                <span>+211 XXX XXX XXX</span>
              </li>
              <li className="flex items-center space-x-2 text-muted-foreground">
                <Mail size={18} />
                <span>info@aptcentre.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p className="mb-2">© {currentYear} APT Centre. All rights reserved.</p>
          <p className="text-sm">
            Designed and Built by{" "}
            <a
              href="https://www.linkedin.com/in/simon-akuien-atem"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Simon Akuien Atem
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
