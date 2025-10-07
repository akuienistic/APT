import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Edit, Eye, EyeOff, ImagePlus } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  published: boolean;
}

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    excerpt: "",
    image: "",
    published: false,
  });
  const { toast } = useToast();

  // Load blogs from localStorage on mount
  useEffect(() => {
    if (isAuthenticated) {
      const savedBlogs = localStorage.getItem("apt-blogs");
      if (savedBlogs) {
        setBlogs(JSON.parse(savedBlogs));
      }
    }
  }, [isAuthenticated]);

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && blogs.length > 0) {
      localStorage.setItem("apt-blogs", JSON.stringify(blogs));
    }
  }, [blogs, isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "apt2024admin") {
      setIsAuthenticated(true);
      toast({
        title: "Login Successful",
        description: "Welcome to APT Centre Admin Panel",
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Incorrect password",
        variant: "destructive",
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEditing: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (isEditing && editingBlog) {
          setEditingBlog({ ...editingBlog, image: base64String });
        } else {
          setNewBlog({ ...newBlog, image: base64String });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateBlog = () => {
    if (!newBlog.title || !newBlog.content || !newBlog.excerpt) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const blog: BlogPost = {
      id: Date.now().toString(),
      title: newBlog.title,
      content: newBlog.content,
      excerpt: newBlog.excerpt,
      image: newBlog.image || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
      date: new Date().toISOString(),
      published: newBlog.published,
    };

    setBlogs([...blogs, blog]);
    setNewBlog({ title: "", content: "", excerpt: "", image: "", published: false });
    toast({
      title: "Success",
      description: "Blog post created successfully",
    });
  };

  const handleUpdateBlog = () => {
    if (!editingBlog) return;

    setBlogs(blogs.map((blog) => (blog.id === editingBlog.id ? editingBlog : blog)));
    setEditingBlog(null);
    toast({
      title: "Success",
      description: "Blog post updated successfully",
    });
  };

  const handleDeleteBlog = (id: string) => {
    setBlogs(blogs.filter((blog) => blog.id !== id));
    toast({
      title: "Success",
      description: "Blog post deleted successfully",
    });
  };

  const togglePublishStatus = (id: string) => {
    setBlogs(
      blogs.map((blog) =>
        blog.id === id ? { ...blog, published: !blog.published } : blog
      )
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-heading text-center">
              APT Centre Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-gradient-gold">
            Blog Management
          </h1>
          <Button
            variant="destructive"
            onClick={() => {
              setIsAuthenticated(false);
              setPassword("");
            }}
          >
            Logout
          </Button>
        </div>

        {/* Create/Edit Blog Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>
              {editingBlog ? "Edit Blog Post" : "Create New Blog Post"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Title *</Label>
              <Input
                placeholder="Blog title"
                value={editingBlog ? editingBlog.title : newBlog.title}
                onChange={(e) =>
                  editingBlog
                    ? setEditingBlog({ ...editingBlog, title: e.target.value })
                    : setNewBlog({ ...newBlog, title: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Excerpt *</Label>
              <Input
                placeholder="Short description (shown in blog list)"
                value={editingBlog ? editingBlog.excerpt : newBlog.excerpt}
                onChange={(e) =>
                  editingBlog
                    ? setEditingBlog({ ...editingBlog, excerpt: e.target.value })
                    : setNewBlog({ ...newBlog, excerpt: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Content *</Label>
              <Textarea
                placeholder="Blog content"
                value={editingBlog ? editingBlog.content : newBlog.content}
                onChange={(e) =>
                  editingBlog
                    ? setEditingBlog({ ...editingBlog, content: e.target.value })
                    : setNewBlog({ ...newBlog, content: e.target.value })
                }
                rows={8}
              />
            </div>
            <div>
              <Label>Featured Image</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, !!editingBlog)}
                  className="flex-1"
                />
                <ImagePlus className="h-5 w-5 text-muted-foreground" />
              </div>
              {(editingBlog?.image || newBlog.image) && (
                <img
                  src={editingBlog?.image || newBlog.image}
                  alt="Preview"
                  className="mt-4 h-40 w-auto object-cover rounded-md"
                />
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="publish"
                checked={editingBlog ? editingBlog.published : newBlog.published}
                onCheckedChange={(checked) =>
                  editingBlog
                    ? setEditingBlog({ ...editingBlog, published: checked })
                    : setNewBlog({ ...newBlog, published: checked })
                }
              />
              <Label htmlFor="publish">Publish immediately</Label>
            </div>
            <div className="flex gap-2">
              {editingBlog ? (
                <>
                  <Button onClick={handleUpdateBlog} className="flex-1">
                    Update Blog Post
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setEditingBlog(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={handleCreateBlog} className="w-full">
                  Create Blog Post
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Existing Blogs List */}
        <Card>
          <CardHeader>
            <CardTitle>Existing Blog Posts ({blogs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {blogs.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No blog posts yet. Create your first one above!
              </p>
            ) : (
              <div className="space-y-4">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="flex items-start gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    {blog.image && (
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-24 h-24 object-cover rounded-md"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{blog.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {blog.excerpt}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(blog.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => togglePublishStatus(blog.id)}
                            title={blog.published ? "Published" : "Draft"}
                          >
                            {blog.published ? (
                              <Eye className="h-4 w-4 text-green-600" />
                            ) : (
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingBlog(blog)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteBlog(blog.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
