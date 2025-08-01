import { Button } from './ui/button';
import { Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:john.doe@example.com', label: 'Email' },
  ];

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl mb-4">John Doe</h3>
            <p className="text-muted-foreground mb-6">
              Full-stack developer passionate about creating beautiful, functional, and user-centered digital experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <Button
                  key={link.label}
                  variant="ghost"
                  size="icon"
                  asChild
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={link.label}
                  >
                    <link.icon className="size-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="mb-4">Get In Touch</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>San Francisco, CA</p>
              <p>john.doe@example.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
            <Button className="mt-4" onClick={() => scrollToSection('#contact')}>
              Start a Project
            </Button>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            © {currentYear} John Doe. Made with{' '}
            <Heart className="size-4 text-red-500 fill-current" />{' '}
            using React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}