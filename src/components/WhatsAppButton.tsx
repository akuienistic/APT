import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => {
  const whatsappNumber = "211XXXXXXXXX"; // Replace with actual number
  const message = encodeURIComponent("Hello! I'd like to inquire about booking a venue at APT Centre.");

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors gold-glow"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} />
    </motion.a>
  );
};

export default WhatsAppButton;
