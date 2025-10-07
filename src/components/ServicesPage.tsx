import { Wrench, Fan, Settings, Thermometer, Wind, CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Fan,
      title: 'AC Installation',
      description: 'Professional installation of new air conditioning systems for residential and commercial properties. We help you choose the right unit size and ensure optimal performance.',
      keywords: 'air conditioner installation, new AC unit, HVAC installation',
      features: ['Energy-efficient systems', 'Proper sizing consultation', 'Warranty registration', 'Post-installation support']
    },
    {
      icon: Wrench,
      title: 'AC Repair',
      description: 'Fast and reliable AC repair services for all makes and models. From refrigerant leaks to compressor issues, our certified technicians fix it right the first time.',
      keywords: 'air conditioner repair, AC fix, emergency HVAC repair',
      features: ['24/7 emergency service', 'Same-day repairs available', 'All brands serviced', '90-day service guarantee']
    },
    {
      icon: Settings,
      title: 'Preventive Maintenance',
      description: 'Regular AC maintenance to keep your system running efficiently and prevent costly breakdowns. Our tune-up service extends equipment life and reduces energy bills.',
      keywords: 'AC maintenance, HVAC tune-up, air conditioner service',
      features: ['Seasonal tune-ups', 'Filter replacement', 'System cleaning', 'Performance optimization']
    },
    {
      icon: Thermometer,
      title: 'Duct Cleaning & Repair',
      description: 'Improve indoor air quality and system efficiency with professional duct cleaning and sealing services. Remove dust, allergens, and debris from your ductwork.',
      keywords: 'duct cleaning, air duct repair, HVAC ductwork',
      features: ['Complete duct inspection', 'Sanitization services', 'Leak detection and sealing', 'Improved air quality']
    },
    {
      icon: Wind,
      title: 'Indoor Air Quality',
      description: 'Enhance your home or office environment with air purifiers, humidifiers, and filtration systems. Breathe easier with cleaner, healthier air.',
      keywords: 'indoor air quality, air purification, HVAC filters',
      features: ['UV air purifiers', 'HEPA filtration', 'Humidity control', 'Allergen reduction']
    },
    {
      icon: CheckCircle,
      title: 'Commercial HVAC Services',
      description: 'Comprehensive commercial air conditioning solutions for businesses, offices, and industrial facilities. Minimize downtime with reliable service contracts.',
      keywords: 'commercial HVAC, business AC service, industrial cooling',
      features: ['Scheduled maintenance plans', 'Large-scale installations', 'Energy audits', 'Priority service response']
    }
  ];

  return (
    <section id="services" className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Air Conditioning Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From installation to repair and maintenance, Cool Air Pro offers comprehensive HVAC solutions
            to keep your space comfortable year-round
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <service.icon className="text-blue-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-1" size={16} />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            Why Choose Cool Air Pro?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start">
              <CheckCircle className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg mb-2">Affordable & Transparent Pricing</h4>
                <p className="text-gray-600">
                  Competitive rates with upfront quotes and no hidden fees
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <CheckCircle className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg mb-2">Certified Technicians</h4>
                <p className="text-gray-600">
                  EPA-certified professionals with ongoing training
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <CheckCircle className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg mb-2">Quality Workmanship</h4>
                <p className="text-gray-600">
                  Every job backed by our satisfaction guarantee
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <CheckCircle className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg mb-2">Fast Response Times</h4>
                <p className="text-gray-600">
                  Same-day service available for urgent repairs
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 md:p-12 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need AC Service? We're Here to Help
          </h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Get a free estimate on any of our services. Our friendly team is ready to answer your questions
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all hover:scale-105 shadow-lg"
          >
            Request Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
