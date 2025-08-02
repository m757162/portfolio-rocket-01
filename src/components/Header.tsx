import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Moon, Sun, Menu, X, Download, Github, Linkedin, Twitter } from 'lucide-react';

export function Header() {
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-effect neon-border backdrop-blur-xl py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="relative">
                <h1 className="text-2xl font-bold neon-gradient-text pulse-neon">
                  &lt;DevPortfolio/&gt;
                </h1>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-20 animate-pulse"></div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-medium text-white hover:text-cyan-400 transition-colors duration-300 group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Social Links & Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-full glass-effect hover:neon-glow transition-all duration-300 hover-lift"
                  aria-label={social.label}
                >
                  <social.icon className="size-4 text-cyan-400" />
                </a>
              ))}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="p-2 rounded-full glass-effect hover:neon-glow transition-all duration-300"
              >
                {isDark ? (
                  <Sun className="size-4 text-yellow-400" />
                ) : (
                  <Moon className="size-4 text-blue-400" />
                )}
              </Button>

              <Button className="neon-gradient-bg text-black font-medium px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 hover-lift">
                <Download className="size-4 mr-2" />
                Resume
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 glass-effect"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="size-5 text-cyan-400" />
              ) : (
                <Menu className="size-5 text-cyan-400" />
              )}
            </Button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-full glass-effect neon-border transform transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <nav className="space-y-6">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-white hover:text-cyan-400 transition-colors duration-300 hover:translate-x-2 transform"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animation: isMobileMenuOpen ? 'slideInFromRight 0.5s ease-out forwards' : 'none'
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center space-x-4 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-3 rounded-full glass-effect hover:neon-glow transition-all duration-300"
                  >
                    <social.icon className="size-5 text-cyan-400" />
                  </a>
                ))}
              </div>

              <Button
                onClick={toggleTheme}
                className="w-full mb-4 glass-effect hover:neon-glow text-white"
              >
                {isDark ? (
                  <>
                    <Sun className="size-4 mr-2 text-yellow-400" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="size-4 mr-2 text-blue-400" />
                    Dark Mode
                  </>
                )}
              </Button>

              <Button className="w-full neon-gradient-bg text-black font-medium">
                <Download className="size-4 mr-2" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}