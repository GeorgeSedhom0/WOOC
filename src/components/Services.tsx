import {
  CodeBracketIcon,
  ServerIcon,
  DevicePhoneMobileIcon,
  WindowIcon,
  CloudIcon,
  CpuChipIcon,
} from "@heroicons/react/24/outline";

const services = [
  {
    title: "Custom Web Applications",
    description:
      "Responsive, modern web applications built with React, TypeScript, and other cutting-edge technologies.",
    icon: CodeBracketIcon,
    bgClass: "bg-blue-50 dark:bg-blue-900/20",
    iconClass: "text-blue-600 dark:text-blue-300",
  },
  {
    title: "Windows Desktop Apps",
    description:
      "Electron-based desktop applications with native-like performance and cross-platform capabilities.",
    icon: WindowIcon,
    bgClass: "bg-green-50 dark:bg-green-900/20",
    iconClass: "text-green-600 dark:text-green-300",
  },
  {
    title: "Backend & API Development",
    description:
      "Robust and scalable backend solutions using FastAPI, Python, and PostgreSQL for reliable data management.",
    icon: ServerIcon,
    bgClass: "bg-blue-50 dark:bg-blue-900/20",
    iconClass: "text-blue-600 dark:text-blue-300",
  },
  {
    title: "Mobile-Responsive Design",
    description:
      "Interfaces that work seamlessly across all devices with modern frameworks like MUI and Tailwind CSS.",
    icon: DevicePhoneMobileIcon,
    bgClass: "bg-green-50 dark:bg-green-900/20",
    iconClass: "text-green-600 dark:text-green-300",
  },
  {
    title: "Cloud Solutions",
    description:
      "Deployment and management of applications on cloud platforms with proper scaling and monitoring.",
    icon: CloudIcon,
    bgClass: "bg-blue-50 dark:bg-blue-900/20",
    iconClass: "text-blue-600 dark:text-blue-300",
  },
  {
    title: "AI Integration",
    description:
      "Custom AI solutions from machine learning models to LLM integration with leading providers like OpenAI.",
    icon: CpuChipIcon,
    bgClass: "bg-green-50 dark:bg-green-900/20",
    iconClass: "text-green-600 dark:text-green-300",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            We build powerful, functional applications tailored to your specific
            needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-xl p-6 shadow-lg transition-all hover:shadow-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800"
            >
              <div
                className={`rounded-full w-16 h-16 flex items-center justify-center mb-6 ${service.bgClass}`}
              >
                <service.icon className={`w-8 h-8 ${service.iconClass}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
