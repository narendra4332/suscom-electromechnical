import { Factory, Bot, Settings, Cable } from "lucide-react";

export default function Industries() {
  const items = [
    {
      title: "Factory Automation",
      icon: Factory,
      desc: "High-performance cables for automated production systems.",
    },
    {
      title: "Robotics Systems",
      icon: Bot,
      desc: "Flexible and durable cables for robotic applications.",
    },
    {
      title: "CNC Machines",
      icon: Settings,
      desc: "Precision cables for CNC and industrial machinery.",
    },
    {
      title: "Control Panels",
      icon: Cable,
      desc: "Reliable wiring solutions for control and power panels.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-4xl font-bold mb-4">
          Automation Cable Solutions
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We specialize in manufacturing high-quality cables for industrial
          automation, robotics, and precision machinery.
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-8">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative p-8 bg-white border rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 group"
              >

                {/* TOP ACCENT */}
                <div className="absolute top-0 left-0 w-full h-1 bg-[#bce803]" />

                {/* ICON */}
                <div className="mb-4 flex justify-center">
                  <div className="p-3 rounded-lg bg-[#bce803]/10 group-hover:bg-[#bce803] transition">
                    <Icon className="w-6 h-6 text-[#bce803] group-hover:text-black transition" />
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="font-semibold text-lg mb-2 group-hover:text-[#bce803] transition">
                  {item.title}
                </h3>

                {/* DESC */}
                <p className="text-gray-600 text-sm">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}