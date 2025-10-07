import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  published: boolean;
}

const Blog = () => {
  // In a real app, this would come from a backend or context
  const publishedBlogs: BlogPost[] = JSON.parse(
    localStorage.getItem("apt-blogs") || "[]"
  ).filter((blog: BlogPost) => blog.published);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gradient-gold mb-6">
              APT Centre Blog
            </h1>
            <p className="text-xl text-muted-foreground">
              Stay updated with the latest news, tips, and stories from South Sudan's premier events venue.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {publishedBlogs.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No blog posts published yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedBlogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(blog.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          APT Centre
                        </div>
                      </div>
                      <h3 className="text-2xl font-heading font-bold mb-3 text-foreground">
                        {blog.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 flex-1">
                        {blog.excerpt}
                      </p>
                      <button className="text-primary font-medium hover:underline self-start">
                        Read More →
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
