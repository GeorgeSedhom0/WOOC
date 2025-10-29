import { useState } from "react";

import zerowattLogo from "../assets/zerowatt.webp";

const caseStudies = [
  {
    id: "zerowatt",
    name: "Zerowatt Industrial",
    category: "Energy & Utilities",
    description:
      "Partnered with Zerowatt to introduce their 24/7 digital energy brain across a multi-plant portfolio, unifying data from PLCs, SCADA, and utility meters into one command view.",
    image: "zerowatt-logo",
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Azure IoT"],
    results: [
      "Delivered a 28% energy-cost reduction inside the first 90 days of rollout",
      "Delivered continuous monitoring with expert playbooks baked into the UI",
      "Rolled out rapid savings workflows that scale from a single line to plant-wide operations",
    ],
  },
  {
    id: "white-smoke",
    name: "White Smoke Store",
    category: "Retail",
    description:
      "Developed a comprehensive store management system with inventory tracking, supplier management, and a modern POS interface.",
    image: "white-smoke-case.svg", // Will be created with an inline SVG
    technologies: ["React", "TypeScript", "PostgreSQL", "Electron"],
    results: [
      "Reduced checkout time by 40%",
      "Improved inventory accuracy to 98%",
      "Streamlined supplier ordering process",
    ],
  },
];

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState(caseStudies[0]);

  // SVG representations based on case study type
  const getIllustration = (id: string) => {
    switch (id) {
      case "white-smoke":
        return (
          <svg
            className="w-full h-full"
            viewBox="0 0 200 150"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="40"
              y="30"
              width="120"
              height="80"
              fill="#f0f0f0"
              stroke="#d1d1d1"
              strokeWidth="2"
            />
            <rect
              x="50"
              y="40"
              width="100"
              height="15"
              fill="#0066cc"
              opacity="0.8"
              rx="2"
            />
            <rect
              x="50"
              y="65"
              width="40"
              height="35"
              fill="#00aa66"
              opacity="0.7"
              rx="2"
            />
            <rect
              x="100"
              y="65"
              width="40"
              height="10"
              fill="#0066cc"
              opacity="0.5"
              rx="2"
            />
            <rect
              x="100"
              y="80"
              width="40"
              height="10"
              fill="#0066cc"
              opacity="0.5"
              rx="2"
            />
            <rect
              x="100"
              y="95"
              width="40"
              height="5"
              fill="#00aa66"
              opacity="0.7"
              rx="2"
            />
          </svg>
        );
      case "zerowatt":
        return (
          <div className="w-full h-full flex items-center justify-center p-6">
            <img
              src={zerowattLogo}
              alt="Zerowatt Industrial logo"
              className="max-h-100 w-full object-contain"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="case-studies" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Case Studies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            See how we've helped businesses transform their operations with
            custom solutions
          </p>
        </div>

        {/* Case Study Selection Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {caseStudies.map((study) => (
            <button
              key={study.id}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                activeCase.id === study.id
                  ? "bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-md"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
              }`}
              onClick={() => setActiveCase(study)}
            >
              {study.name}
            </button>
          ))}
        </div>

        {/* Active Case Study */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Image/Illustration Side */}
            <div className="bg-gradient-to-br from-blue-600/10 to-green-600/10 dark:from-blue-600/20 dark:to-green-600/20 p-8 flex items-center justify-center">
              <div className="w-full max-w-95 aspect-video">
                {getIllustration(activeCase.id)}
              </div>
            </div>

            {/* Content Side */}
            <div className="p-8">
              <div className="inline-block px-3 py-1 mb-4 text-xs font-medium text-blue-600 dark:text-white bg-blue-600/10 dark:bg-blue-600/20 rounded-full">
                {activeCase.category}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {activeCase.name}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {activeCase.description}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeCase.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                  Key Results
                </h4>
                <ul className="space-y-2">
                  {activeCase.results.map((result, index) => (
                    <li key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-5 h-5 mt-0.5 text-green-600 dark:text-green-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="white"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="ml-2 text-gray-700 dark:text-gray-300">
                        {result}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
