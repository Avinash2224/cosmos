import { Camera, Film, Globe, Palette, TrendingUp, X, ChevronRight } from 'lucide-react';

interface ServiceDetailProps {
  service: {
    id: string;
    icon: string;
    title: string;
    tagline: string;
    description: string;
    includes: string[];
  };
  onClose: () => void;
}

const iconMap = {
  film: Film,
  camera: Camera,
  globe: Globe,
  palette: Palette,
  trending: TrendingUp
};

export default function ServiceDetail({ service, onClose }: ServiceDetailProps) {
  const IconComponent = iconMap[service.icon as keyof typeof iconMap];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-600 hover:text-amber-900 transition-colors z-10"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="bg-gradient-to-br from-amber-900 to-stone-800 rounded-t-3xl p-12 text-white">
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-white bg-opacity-20 p-4 rounded-2xl">
              <IconComponent className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">{service.title}</h2>
            </div>
          </div>
          <p className="text-xl text-stone-100 leading-relaxed">{service.tagline}</p>
        </div>

        <div className="p-12">
          <div className="mb-10">
            <p className="text-xl text-stone-700 leading-relaxed">{service.description}</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-amber-900 mb-6">What's Included:</h3>
            <div className="space-y-4">
              {service.includes.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <ChevronRight className="w-6 h-6 text-amber-900 flex-shrink-0 mt-0.5" />
                  <p className="text-lg text-stone-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex gap-4">
            <a
              href="#contact"
              onClick={onClose}
              className="bg-amber-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-800 transition-all shadow-lg"
            >
              Get Started
            </a>
            <button
              onClick={onClose}
              className="bg-stone-100 text-stone-800 px-8 py-4 rounded-full font-semibold hover:bg-stone-200 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
