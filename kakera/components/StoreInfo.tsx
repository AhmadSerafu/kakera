import { BadgeCheck, Truck, CreditCard, CalendarClock } from "lucide-react";

export default function StoreInfo() {
  const features = [
    {
      icon: <BadgeCheck size={40} className="text-orange-500" />,
      title: "Official Licensed Products",
      description:
        "All figures are 100% authentic and officially licensed from Japanese manufacturers.",
    },
    {
      icon: <Truck size={40} className="text-orange-500" />,
      title: "Nationwide Shipping",
      description:
        "We ship across Indonesia with safe packaging to protect your precious collectibles.",
    },
    {
      icon: <CreditCard size={40} className="text-orange-500" />,
      title: "Secure Payment",
      description:
        "Multiple payment methods available including transfer bank, e-wallet, and COD.",
    },
    {
      icon: <CalendarClock size={40} className="text-orange-500" />,
      title: "Easy Pre-Order",
      description:
        "Pre-order your favorite upcoming figures and pay with affordable down payment.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-gray-800">
            Why Choose Kakera?
          </h2>
          <p className="text-gray-500 mt-2">
            Your trusted anime collectibles store in Indonesia
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center gap-3"
            >
              <span className="text-4xl">{feature.icon}</span>
              <h3 className="font-bold text-gray-800">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
