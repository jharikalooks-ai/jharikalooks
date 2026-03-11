import { Truck, ShieldCheck, BadgePercent, Globe } from 'lucide-react';

const WholesaleBenefits = () => {
  const benefits = [
    {
      icon: <BadgePercent className="w-10 h-10" />,
      title: "Direct Factory Pricing",
      desc: "Get the best margins with our direct-from-manufacturer wholesale rates."
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast Global Shipping",
      desc: "Reliable logistics partners to deliver your bulk orders safely across the globe."
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Quality Assurance",
      desc: "Every single piece undergoes a rigorous 3-step quality check process."
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Exclusive Designs",
      desc: "Access unique handloom and designer patterns not available elsewhere."
    }
  ];

  return (
    <section id="wholesale" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-800 mx-auto mb-6 group-hover:bg-amber-800 group-hover:text-amber-50 transition-all duration-300 transform group-hover:rotate-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-amber-950 mb-3">{benefit.title}</h3>
              <p className="text-amber-800/60 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WholesaleBenefits;
