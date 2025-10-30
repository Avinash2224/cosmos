import { Building2, Star } from 'lucide-react';

const clients = [
  { name: 'Luxury Hotels & Resorts', category: 'Hospitality' },
  { name: 'Fashion & Lifestyle Brands', category: 'Retail' },
  { name: 'Real Estate Developers', category: 'Property' },
  { name: 'F&B Restaurants & Cafes', category: 'Food & Beverage' },
  { name: 'Tech Startups', category: 'Technology' },
  { name: 'E-commerce Platforms', category: 'Digital Commerce' },
  { name: 'Automotive Brands', category: 'Automotive' },
  { name: 'Healthcare & Wellness', category: 'Medical' },
  { name: 'Financial Services', category: 'Finance' },
  { name: 'Educational Institutions', category: 'Education' },
  { name: 'Entertainment & Events', category: 'Entertainment' },
  { name: 'Beauty & Cosmetics', category: 'Beauty' }
];

const testimonials = [
  {
    quote: "360 Studios transformed our brand presence completely. Their cinematic approach to social media has tripled our engagement.",
    author: "Sarah Mitchell",
    role: "Marketing Director",
    company: "Luxe Hotels"
  },
  {
    quote: "The attention to detail and creative vision they bring is unmatched. Every shoot feels like a high-end production.",
    author: "James Chen",
    role: "CEO",
    company: "TechVision Inc"
  },
  {
    quote: "From strategy to execution, they handled everything seamlessly. Our campaign ROI exceeded all expectations.",
    author: "Priya Sharma",
    role: "Brand Manager",
    company: "Elite Fashion"
  }
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-amber-900 mb-4">Our Clients</h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Trusted by leading brands across industries to deliver exceptional visual content and digital experiences
          </p>
        </div>

        <div className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                className="group bg-stone-50 p-6 rounded-xl hover:bg-amber-900 transition-all duration-300 border border-stone-200 hover:border-amber-900"
              >
                <div className="flex items-start space-x-3">
                  <Building2 className="w-6 h-6 text-amber-900 group-hover:text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-stone-900 group-hover:text-white mb-1 transition-colors">
                      {client.name}
                    </h3>
                    <p className="text-sm text-stone-600 group-hover:text-stone-200 transition-colors">
                      {client.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-amber-900 text-center mb-12">What Our Clients Say</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-900 fill-amber-900" />
                  ))}
                </div>
                <p className="text-stone-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-stone-300 pt-4">
                  <p className="font-bold text-stone-900">{testimonial.author}</p>
                  <p className="text-sm text-stone-600">{testimonial.role}</p>
                  <p className="text-sm text-amber-900 font-semibold">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center bg-gradient-to-br from-amber-900 to-stone-800 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Join Our Growing Family?</h3>
          <p className="text-xl text-stone-200 mb-8 max-w-2xl mx-auto">
            Let's create something extraordinary together. Partner with 360 Studios and elevate your brand to new heights.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-amber-900 px-10 py-4 rounded-full font-semibold hover:bg-stone-100 transition-all shadow-lg"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
