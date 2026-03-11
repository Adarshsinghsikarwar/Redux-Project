import { Shield, Target, Users, Award } from "lucide-react";

const About = () => {
  const stats = [
    { label: "Active Users", value: "10K+", icon: Users },
    { label: "Products Sold", value: "150K+", icon: Target },
    { label: "Quality Awards", value: "25+", icon: Award },
    { label: "Secure Payment", value: "100%", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="relative py-24 overflow-hidden bg-white border-b border-gray-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent blur-3xl opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Everything you need for{" "}
            <span className="text-indigo-600">Modern Shopping</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            We're on a mission to redefine the online shopping experience. By
            combining premium curation with seamless technology, we bring you
            products that inspire and simplify your life.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Narrative Section */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Our Story & Vision
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Founded in 2024, STORE. began with a simple idea: that
              high-quality, ethically-sourced products should be accessible to
              everyone without compromising on style or functionality.
            </p>
            <p>
              Today, we serve a global community of forward-thinking
              individuals. Our team is dedicated to searching the world for
              unique items that meet our rigorous standards for quality and
              design.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center py-20 border-b border-gray-200 mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
              Ready to start shopping?
            </h2>
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95">
              Browse Collection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
