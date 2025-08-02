import { Card } from './ui/card';

export function ClientBrands() {
  const clients = [
    {
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop',
      category: 'Enterprise'
    },
    {
      name: 'StartupXYZ',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop',
      category: 'Startup'
    },
    {
      name: 'CreativeStudio',
      logo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=120&h=60&fit=crop',
      category: 'Agency'
    },
    {
      name: 'FinanceFlow',
      logo: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=120&h=60&fit=crop',
      category: 'Fintech'
    },
    {
      name: 'HealthTech',
      logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=120&h=60&fit=crop',
      category: 'Healthcare'
    },
    {
      name: 'EduPlatform',
      logo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=120&h=60&fit=crop',
      category: 'Education'
    },
    {
      name: 'RetailMax',
      logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=120&h=60&fit=crop',
      category: 'E-commerce'
    },
    {
      name: 'CloudTech',
      logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&h=60&fit=crop',
      category: 'Cloud Services'
    },
    {
      name: 'MediaHub',
      logo: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=120&h=60&fit=crop',
      category: 'Media'
    },
    {
      name: 'FoodieApp',
      logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=120&h=60&fit=crop',
      category: 'Food Tech'
    },
    {
      name: 'TravelCo',
      logo: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=120&h=60&fit=crop',
      category: 'Travel'
    },
    {
      name: 'PropTech',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=120&h=60&fit=crop',
      category: 'Real Estate'
    }
  ];

  const testimonialStats = [
    { number: '50+', label: 'Happy Clients' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '90%', label: 'Repeat Clients' }
  ];

  const industryHighlights = [
    'Fortune 500 Companies',
    'Y Combinator Startups',
    'Healthcare Providers',
    'Financial Institutions',
    'E-commerce Platforms',
    'Educational Organizations'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-accent/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Trusted by Industry Leaders</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I've had the privilege of working with amazing companies across various industries, 
            from innovative startups to established enterprises.
          </p>
        </div>

        {/* Client Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {testimonialStats.map((stat, index) => (
            <Card key={stat.label} className="p-6 text-center border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
              <div className="text-2xl gradient-text mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Client Logos Grid */}
        <div className="mb-16">
          <h3 className="text-xl mb-8 text-center">Companies I've Worked With</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {clients.map((client, index) => (
              <Card key={client.name} className="p-6 border-0 colorful-shadow hover:colorful-glow transition-all duration-300 group">
                <div className="aspect-[2/1] flex items-center justify-center mb-3">
                  <img 
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="text-center">
                  <div className="text-sm mb-1">{client.name}</div>
                  <div className="text-xs text-muted-foreground">{client.category}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Industry Highlights */}
        <div className="mb-16">
          <h3 className="text-xl mb-8 text-center">Industries Served</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {industryHighlights.map((industry, index) => (
              <div
                key={industry}
                className="px-6 py-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/20 hover:border-primary/40 transition-colors"
                style={{ 
                  background: `linear-gradient(135deg, hsl(${200 + index * 40}, 60%, 95%), hsl(${220 + index * 40}, 60%, 90%))`,
                  borderColor: `hsl(${200 + index * 40}, 60%, 70%)`
                }}
              >
                <span className="text-sm">{industry}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="p-8 text-center border-0 colorful-shadow bg-gradient-to-br from-primary/5 to-accent/5">
          <h4 className="text-2xl mb-4">Ready to Join These Success Stories?</h4>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Whether you're a startup looking to build your MVP or an enterprise seeking to modernize your technology stack, 
            I'm here to help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:opacity-90 transition-opacity colorful-shadow hover:colorful-glow">
              Start Your Project
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors">
              View Case Studies
            </button>
          </div>
        </Card>
      </div>
    </section>
  );
}