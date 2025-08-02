import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Blog() {
  const featuredArticle = {
    title: 'The Future of Web Development: Trends to Watch in 2024',
    excerpt: 'Exploring the latest trends in web development including AI integration, Web3 technologies, and the evolution of frontend frameworks that are shaping the future of digital experiences.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    category: 'Web Development',
    readTime: '8 min read',
    publishDate: '2024-01-15',
    views: '2.5K',
    gradient: 'from-blue-500 to-purple-600'
  };

  const articles = [
    {
      title: 'Building Scalable React Applications with Next.js 14',
      excerpt: 'Learn how to leverage the latest features in Next.js 14 to build performant and scalable React applications with server components and improved routing.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
      category: 'React',
      readTime: '12 min read',
      publishDate: '2024-01-10',
      views: '1.8K',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'TypeScript Best Practices for Large-Scale Applications',
      excerpt: 'Discover advanced TypeScript patterns and best practices that help maintain code quality and developer productivity in enterprise applications.',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
      category: 'TypeScript',
      readTime: '10 min read',
      publishDate: '2024-01-05',
      views: '3.2K',
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Optimizing Web Performance: A Complete Guide',
      excerpt: 'Comprehensive guide to web performance optimization covering everything from image optimization to code splitting and caching strategies.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      category: 'Performance',
      readTime: '15 min read',
      publishDate: '2023-12-28',
      views: '4.1K',
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Understanding Modern CSS: Grid, Flexbox, and Container Queries',
      excerpt: 'Master modern CSS layout techniques and responsive design patterns that work across all devices and browsers.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      category: 'CSS',
      readTime: '9 min read',
      publishDate: '2023-12-20',
      views: '2.9K',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      title: 'Building REST APIs with Node.js and Express',
      excerpt: 'Step-by-step guide to creating robust and secure REST APIs using Node.js, Express, and modern authentication patterns.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop',
      category: 'Backend',
      readTime: '14 min read',
      publishDate: '2023-12-15',
      views: '3.7K',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'Deploying Applications to AWS: A Practical Guide',
      excerpt: 'Learn how to deploy and scale web applications on AWS using modern DevOps practices and infrastructure as code.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
      category: 'DevOps',
      readTime: '11 min read',
      publishDate: '2023-12-10',
      views: '2.3K',
      gradient: 'from-yellow-500 to-orange-600'
    }
  ];

  const categories = ['All', 'Web Development', 'React', 'TypeScript', 'Performance', 'CSS', 'Backend', 'DevOps'];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/20 to-accent/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-br from-secondary/15 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Latest Articles</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Insights, tutorials, and thoughts on web development, design, and technology. 
            I regularly share my knowledge and experiences to help the developer community.
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="size-5 text-primary" />
            <h3 className="text-xl">Featured Article</h3>
          </div>
          
          <Card className="overflow-hidden border-0 colorful-shadow hover:colorful-glow transition-all duration-300 group">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-64 lg:h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${featuredArticle.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <Badge className="absolute top-4 left-4 bg-white/90 text-gray-800">
                  Featured
                </Badge>
              </div>
              
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant="secondary" className={`bg-gradient-to-r ${featuredArticle.gradient} text-white border-0`}>
                      {featuredArticle.category}
                    </Badge>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {new Date(featuredArticle.publishDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="size-3" />
                        {featuredArticle.readTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="size-3" />
                        {featuredArticle.views} views
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl mb-4 group-hover:text-primary transition-colors">
                    {featuredArticle.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>
                
                <Button className={`bg-gradient-to-r ${featuredArticle.gradient} hover:opacity-90 transition-opacity self-start`}>
                  Read Full Article
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Article Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl">Recent Articles</h3>
            <Button variant="outline">
              View All Articles
              <BookOpen className="ml-2 size-4" />
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <Card key={article.title} className="overflow-hidden border-0 colorful-shadow hover:colorful-glow transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${article.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs"
                      style={{ 
                        background: `linear-gradient(135deg, hsl(${200 + index * 30}, 60%, 60%), hsl(${220 + index * 30}, 60%, 70%))`,
                        color: 'white',
                        border: 'none'
                      }}>
                      {article.category}
                    </Badge>
                    <div className="text-xs text-muted-foreground">{article.views} views</div>
                  </div>
                  
                  <h4 className="mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="size-3" />
                      {new Date(article.publishDate).toLocaleDateString()}
                      <Clock className="size-3 ml-2" />
                      {article.readTime}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <Card className="p-8 border-0 colorful-shadow bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="text-center max-w-2xl mx-auto">
            <h4 className="text-2xl mb-4">Stay Updated</h4>
            <p className="text-muted-foreground mb-6">
              Get the latest articles, tutorials, and insights delivered directly to your inbox. 
              Join 2,500+ developers who are already subscribed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <Button className="gradient-bg colorful-shadow hover:colorful-glow">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              No spam, unsubscribe at any time.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}