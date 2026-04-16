import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Avana Retreat
          </h3>
          <p className="text-gray-400 mb-6">
            Where luxury meets nature. Transform your life in paradise.
          </p>
          <div className="flex space-x-4">
            {['facebook', 'instagram', 'twitter'].map((social) => (
              <a key={social} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                <span className="sr-only">{social}</span>
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Stay With Us</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Villas</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Suites</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Wellness Packages</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Experiences</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Spa & Wellness</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Yoga Retreats</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Culinary Journey</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Contact</h4>
          <div className="space-y-3 text-gray-400">
            <p>+84 123 456 789</p>
            <p>hello@avanaretreat.com</p>
            <p>Phu Quoc Island, Vietnam</p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10 mt-16 pt-12 text-center text-gray-500 text-sm">
        <p>&copy; 2024 Avana Retreat. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;