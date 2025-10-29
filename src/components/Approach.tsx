import {
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  CogIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

const steps = [
  {
    id: 1,
    title: "Consultation",
    description:
      "We start by understanding your business needs, challenges, and goals through in-depth discussions.",
    icon: ChatBubbleLeftRightIcon,
  },
  {
    id: 2,
    title: "Planning & Design",
    description:
      "We create a detailed project plan with technology choices, architecture, and interface design tailored to your requirements.",
    icon: DocumentTextIcon,
  },
  {
    id: 3,
    title: "Development",
    description:
      "Our team builds your solution using modern technologies like TypeScript, React, Python, and more, with regular progress updates.",
    icon: CogIcon,
  },
  {
    id: 4,
    title: "Deployment & Support",
    description:
      "We deploy your solution and provide ongoing support and maintenance to ensure everything runs smoothly.",
    icon: RocketLaunchIcon,
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Approach
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            How we personalize the entire experience to deliver highly
            functional and efficient solutions
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-600 to-green-600"></div>

          {/* Timeline steps */}
          <div className="relative z-10">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col md:flex-row items-center mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    <span
                      className={`${
                        index % 2 === 0
                          ? "text-blue-600 dark:text-blue-300"
                          : "text-green-600 dark:text-green-300"
                      }`}
                    >
                      {step.id}.
                    </span>{" "}
                    {step.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    {step.description}
                  </p>
                </div>

                <div className="mx-6 my-4 md:mx-0 md:my-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-green-600 text-white shadow-lg">
                    <step.icon className="w-8 h-8" />
                  </div>
                </div>

                <div className="md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Integration Callout */}
        <div className="mt-16 bg-gradient-to-r from-blue-600/10 to-green-600/10 dark:from-blue-600/20 dark:to-green-600/20 p-8 rounded-xl shadow-lg">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/4 flex justify-center mb-6 md:mb-0">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-16 h-16 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
                  />
                </svg>
              </div>
            </div>
            <div className="md:w-3/4 md:pl-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                AI Integration
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We're passionate about integrating artificial intelligence into
                workflows where it adds real value. From basic machine learning
                for predictive analytics to deploying sophisticated LLMs for
                complex tasks, we help you harness the power of AI—whether
                through open-source, self-hosted solutions or integration with
                leading providers like OpenAI and Google.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-blue-100 rounded-full text-sm">
                  Predictive Analytics
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100 rounded-full text-sm">
                  LLM Integration
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-blue-100 rounded-full text-sm">
                  Self-hosted Solutions
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100 rounded-full text-sm">
                  AI-Powered Workflows
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
