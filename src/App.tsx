import { useState, useEffect } from 'react';
import { Camera, Film, Palette, TrendingUp, Play, ChevronRight, Instagram, Facebook, Twitter, Mail, Phone, Menu, X, Globe } from 'lucide-react';
import ServiceDetail from './components/ServiceDetail';
import Clients from './components/Clients';
import { services } from './data/services';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Camera className={`w-8 h-8 transition-colors ${scrolled ? 'text-amber-900' : 'text-white'}`} />
              <span className={`text-2xl font-bold transition-colors ${scrolled ? 'text-amber-900' : 'text-white'}`}>360 Studios</span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'Services', 'Portfolio', 'Clients', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`font-medium transition-colors hover:text-amber-700 ${scrolled ? 'text-stone-800' : 'text-white'}`}
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden transition-colors ${scrolled ? 'text-amber-900' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {['Home', 'Services', 'Portfolio', 'Clients', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-stone-800 font-medium hover:text-amber-700 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-stone-800 to-amber-950"></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Where Vision<br />Meets Reality
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            360° social media solutions. From cinematic reels to high-end advertising campaigns,
            we craft visual stories that captivate and convert.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#portfolio"
              className="group bg-white text-amber-900 px-8 py-4 rounded-full font-semibold hover:bg-stone-100 transition-all flex items-center justify-center space-x-2"
            >
              <span>View Our Work</span>
              <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-amber-900 transition-all"
            >
              Get Started
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </section>

      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-amber-900 mb-4">Our Services</h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              At 360 Studios, we merge cinematic production with digital strategy — creating visuals that not only impress but influence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const iconMap = {
                film: Film,
                camera: Camera,
                globe: Globe,
                palette: Palette,
                trending: TrendingUp
              };
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];

              return (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-200 hover:border-amber-900 cursor-pointer"
                >
                  <div className="text-amber-900 mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-4">{service.title}</h3>
                  <p className="text-stone-600 leading-relaxed mb-4">{service.tagline}</p>
                  <div className="flex items-center text-amber-900 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Learn More</span>
                    <ChevronRight className="w-5 h-5 ml-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {selectedService && (
        <ServiceDetail
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-amber-900 mb-4">Our Portfolio</h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              A showcase of our recent work across photography, videography, and advertising
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { category: 'Commercial Photography', aspect: 'aspect-square' },
              { category: 'Cinematic Reel', aspect: 'aspect-[4/5]' },
              { category: 'Brand Campaign', aspect: 'aspect-square' },
              { category: 'Product Photography', aspect: 'aspect-[4/5]' },
              { category: 'Social Content', aspect: 'aspect-square' },
              { category: 'High-End Ad', aspect: 'aspect-[4/5]' }
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative ${item.aspect} overflow-hidden rounded-2xl cursor-pointer`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-900 to-stone-800"></div>
                <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-90" />
                    <p className="text-xl font-semibold">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-amber-900 text-white px-10 py-4 rounded-full font-semibold hover:bg-amber-800 transition-all shadow-lg hover:shadow-xl">
              View Full Portfolio
            </button>
          </div>
        </div>
      </section>

      <Clients />

      <section id="about" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold text-amber-900 mb-6">About 360 Studios</h2>
              <p className="text-xl text-stone-600 leading-relaxed mb-6">
                We are a full-service creative agency specializing in high-end visual content creation
                and strategic digital marketing. Our team of passionate photographers, cinematographers,
                and digital strategists work together to deliver exceptional results.
              </p>
              <p className="text-xl text-stone-600 leading-relaxed mb-8">
                From concept to execution, we handle every aspect of your brand's visual identity,
                ensuring consistency and excellence across all platforms.
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-amber-900 mb-2">500+</div>
                  <div className="text-stone-600">Projects Completed</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-900 mb-2">200+</div>
                  <div className="text-stone-600">Happy Clients</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-900 mb-2">50M+</div>
                  <div className="text-stone-600">Total Reach</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-amber-900 to-stone-800 shadow-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-amber-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Let's Create Together</h2>
            <p className="text-xl text-stone-200 max-w-2xl mx-auto">
              Ready to elevate your brand? Get in touch and let's discuss your project
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-white mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
                  <p className="text-stone-200">hello@360studios.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-white mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Call Us</h3>
                  <p className="text-stone-200">+1 (555) 360-STUDIO</p>
                </div>
              </div>
              <div className="pt-8">
                <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: <Instagram className="w-6 h-6" />, label: 'Instagram' },
                    { icon: <Facebook className="w-6 h-6" />, label: 'Facebook' },
                    { icon: <Twitter className="w-6 h-6" />, label: 'Twitter' }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-stone-200 focus:outline-none focus:border-white transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-stone-200 focus:outline-none focus:border-white transition-all"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project"
                  className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-stone-200 focus:outline-none focus:border-white transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-white text-amber-900 px-8 py-4 rounded-xl font-semibold hover:bg-stone-100 transition-all shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Camera className="w-6 h-6 text-amber-700" />
              <span className="text-xl font-bold">360 Studios</span>
            </div>
            <p className="text-stone-400">
              © 2025 360 Studios. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
