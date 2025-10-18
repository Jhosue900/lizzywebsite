import { ShoppingCart, ExternalLink } from 'lucide-react';

export default function Wishlist() {
  const components = [
    {
      title: 'Advanced Motor Controller',
      description: 'High-performance brushless motor controller with precision speed control and overload protection for competitive robotics applications.',
      price: '$189.99',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop'
    },
    {
      title: 'Aluminum Chassis Kit',
      description: 'Lightweight yet durable aluminum frame system with modular design for flexible robot configurations and easy assembly.',
      price: '$245.00',
      image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop'
    },
    {
      title: 'Vision Processing Camera',
      description: 'High-resolution camera with fast frame rate for autonomous navigation and object recognition during competitions.',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1606166325683-7d7c1e72937a?w=400&h=300&fit=crop'
    },
    {
      title: 'Pneumatic Gripper System',
      description: 'Competition-grade pneumatic gripper with adjustable pressure control for precise object manipulation and handling.',
      price: '$175.50',
      image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400&h=300&fit=crop'
    },
    {
      title: 'Lithium Battery Pack',
      description: 'High-capacity rechargeable lithium battery system with integrated safety features and extended runtime for long competitions.',
      price: '$210.00',
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop'
    },
    {
      title: 'Precision Sensor Array',
      description: 'Multi-sensor package including ultrasonic, infrared, and proximity sensors for enhanced environmental awareness and navigation.',
      price: '$95.99',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Team Wishlist
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            Components we need to build our next champion robot – every contribution brings us closer to victory
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {components.map((component, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden border-2 border-[#b3b2b2]/20 hover:border-[#0fa2cd] transition-all duration-300 hover:shadow-2xl hover:shadow-[#0fa2cd]/10"
              >
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#102547] to-[#0fa2cd]">
                  <img
                    src={component.image}
                    alt={component.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-[#0fa2cd] text-white px-4 py-2 rounded-lg font-bold text-lg">
                    {component.price}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#102547] mb-3 group-hover:text-[#0fa2cd] transition-colors duration-300">
                    {component.title}
                  </h3>
                  <p className="text-[#686767] leading-relaxed mb-6">
                    {component.description}
                  </p>
                  
                  <button className="w-full bg-gradient-to-r from-[#0fa2cd] to-[#102547] text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-[#0fa2cd]/30 transition-all duration-300 group-hover:scale-105">
                    <ShoppingCart size={20} />
                    <span>Sponsor This Item</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-gradient-to-r from-[#102547] to-[#0fa2cd] p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                Want to Help Our Team?
              </h3>
              <p className="text-[#b3b2b2] mb-6 max-w-2xl">
                Your sponsorship directly supports our team's success. Every component brings us closer to building innovative robots and inspiring the next generation of engineers.
              </p>
              <button className="bg-white text-[#102547] py-3 px-8 rounded-xl font-bold hover:bg-[#b3b2b2] transition-colors duration-300 flex items-center space-x-2 mx-auto">
                <span>Contact Us About Sponsorship</span>
                <ExternalLink size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}