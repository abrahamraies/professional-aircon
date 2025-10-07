import { Shield, Award, Clock, Star } from 'lucide-react';

export default function HomePage() {
  return (
    <section id="home" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Expert Air Conditioning Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Professional AC Installation, Repair & Maintenance for Residential and Commercial Properties
          </p>
          <a
            href="#contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all hover:scale-105 shadow-lg"
          >
            Get a Free Quote Today
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <Shield className="text-blue-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Licensed & Insured</h3>
            <p className="text-gray-600">
              Fully certified HVAC technicians with comprehensive insurance coverage
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <Clock className="text-blue-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">24/7 Emergency Service</h3>
            <p className="text-gray-600">
              Available around the clock for urgent AC repair needs
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <Award className="text-blue-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">15+ Years Experience</h3>
            <p className="text-gray-600">
              Trusted by thousands of satisfied customers since 2010
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 md:p-12 rounded-lg mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            About Cool Air Pro
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-4">
              Welcome to Cool Air Pro, your trusted air conditioning specialist serving the community for over 15 years.
              We are a family-owned business dedicated to providing top-quality HVAC services with honesty, integrity,
              and exceptional customer care.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Our team of EPA-certified technicians specializes in residential and commercial air conditioning installation,
              repair, and maintenance. We work with all major AC brands and models, ensuring your cooling system operates
              at peak efficiency year-round.
            </p>
            <p className="text-lg text-gray-700">
              Whether you need emergency AC repair, routine maintenance, or a complete system replacement, Cool Air Pro
              delivers affordable solutions without compromising quality. We stand behind our work with industry-leading
              warranties and guarantee 100% customer satisfaction.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Fast, professional service! They diagnosed and fixed my AC issue within hours.
                Highly recommend Cool Air Pro for anyone needing reliable AC repair."
              </p>
              <p className="font-bold text-gray-900">- Sarah M.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Excellent installation of our new AC system. The team was punctual, clean, and
                very knowledgeable. Our energy bills have dropped significantly!"
              </p>
              <p className="font-bold text-gray-900">- John D.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Best HVAC company in town! Affordable pricing, honest recommendations, and outstanding
                customer service. They've maintained our AC for 5 years now."
              </p>
              <p className="font-bold text-gray-900">- Maria L.</p>
            </div>
          </div>
        </div>

        <div className="text-center bg-blue-600 text-white p-8 md:p-12 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience Superior AC Service?
          </h2>
          <p className="text-xl mb-6">
            Contact us today for a free consultation and quote
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all hover:scale-105 shadow-lg"
          >
            Contact Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
