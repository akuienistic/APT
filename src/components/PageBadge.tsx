import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface PageBadgeProps {
  message: string;
  icon?: LucideIcon;
  variant?: "default" | "secondary" | "destructive" | "outline";
  className?: string;
}

const PageBadge = ({ message, icon: Icon, variant = "secondary", className = "" }: PageBadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`flex justify-center mb-6 ${className}`}
    >
      <Badge
        variant={variant}
        className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 flex items-center gap-2"
      >
        {Icon && <Icon size={16} />}
        {message}
      </Badge>
    </motion.div>
  );
};

export default PageBadge;
