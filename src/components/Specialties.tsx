import { CheckCircleIcon } from "@heroicons/react/24/solid";

export default function Specialties() {
  return (
    <section id="specialties" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Specialties
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-500 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            Custom solutions for small businesses and startups that need
            specialized tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {" "}
          {/* Image/Illustration Side */}
          <div className="relative">
            {/* Main Illustration */}
            <div className="aspect-video bg-gradient-to-br from-blue-600/20 to-green-500/20 rounded-lg overflow-hidden shadow-lg p-6">
              {/* Manufacturing Illustration - SVG */}
              <div className="w-full h-full flex items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  {/* Background Elements */}
                  <rect
                    x="50"
                    y="150"
                    width="300"
                    height="100"
                    rx="5"
                    className="fill-gray-200 dark:fill-gray-700"
                  />

                  {/* Factory Building */}
                  <rect
                    x="100"
                    y="120"
                    width="200"
                    height="130"
                    rx="5"
                    className="fill-gray-300 dark:fill-gray-600"
                  />

                  {/* Roof */}
                  <polygon
                    points="100,120 200,80 300,120"
                    className="fill-blue-600 dark:fill-blue-400"
                  />

                  {/* Chimney */}
                  <rect
                    x="240"
                    y="60"
                    width="30"
                    height="60"
                    rx="2"
                    className="fill-gray-400 dark:fill-gray-500"
                  />
                  <rect
                    x="235"
                    y="50"
                    width="40"
                    height="15"
                    rx="2"
                    className="fill-gray-500 dark:fill-gray-400"
                  />
                  <ellipse
                    cx="255"
                    cy="50"
                    rx="10"
                    ry="3"
                    className="fill-gray-400 dark:fill-gray-300 animate-ping-slower opacity-70"
                  />

                  {/* Windows */}
                  <rect
                    x="130"
                    y="150"
                    width="40"
                    height="40"
                    rx="2"
                    className="fill-green-400 dark:fill-green-500"
                  />
                  <rect
                    x="230"
                    y="150"
                    width="40"
                    height="40"
                    rx="2"
                    className="fill-green-400 dark:fill-green-500"
                  />

                  {/* Door */}
                  <rect
                    x="180"
                    y="200"
                    width="40"
                    height="50"
                    rx="3"
                    className="fill-gray-600 dark:fill-gray-500"
                  />
                  <circle
                    cx="210"
                    cy="225"
                    r="3"
                    className="fill-gray-400 dark:fill-gray-300"
                  />

                  {/* Conveyor Belt */}
                  <rect
                    x="50"
                    y="230"
                    width="300"
                    height="15"
                    className="fill-gray-500 dark:fill-gray-400"
                  />

                  {/* Conveyor Belt Items - With Animation */}
                  <g className="animate-conveyor">
                    <rect
                      x="70"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-blue-600 dark:fill-blue-400"
                    />
                    <rect
                      x="110"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-green-500 dark:fill-green-400"
                    />
                    <rect
                      x="150"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-blue-600 dark:fill-blue-400"
                    />
                    <rect
                      x="190"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-green-500 dark:fill-green-400"
                    />
                    <rect
                      x="230"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-blue-600 dark:fill-blue-400"
                    />
                    <rect
                      x="270"
                      y="222"
                      width="20"
                      height="20"
                      rx="2"
                      className="fill-green-500 dark:fill-green-400"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* Store POS Illustration */}
            <div className="absolute -bottom-16 -right-8 w-2/3 aspect-video bg-white dark:bg-gray-700 rounded-lg shadow-xl p-4 border-2 border-green-600/20 dark:border-green-300/20">
              <svg viewBox="0 0 300 200" className="w-full h-full">
                {/* Screen */}
                <rect
                  x="20"
                  y="20"
                  width="260"
                  height="80"
                  rx="4"
                  className="fill-blue-600/10 dark:fill-blue-300/20"
                />

                {/* Interface Elements */}
                <rect
                  x="40"
                  y="120"
                  width="120"
                  height="20"
                  rx="3"
                  className="fill-green-600/20 dark:fill-green-300/20"
                />

                {/* Buttons */}
                <rect
                  x="40"
                  y="160"
                  width="80"
                  height="20"
                  rx="10"
                  className="fill-gray-200 dark:fill-gray-600"
                />
                <rect
                  x="180"
                  y="160"
                  width="80"
                  height="20"
                  rx="10"
                  className="fill-green-600 dark:fill-green-300"
                />

                {/* Screen Content */}
                <rect
                  x="40"
                  y="35"
                  width="80"
                  height="10"
                  rx="2"
                  className="fill-blue-600/30 dark:fill-blue-300/40"
                />
                <rect
                  x="40"
                  y="55"
                  width="120"
                  height="10"
                  rx="2"
                  className="fill-blue-600/20 dark:fill-blue-300/30"
                />
                <rect
                  x="40"
                  y="75"
                  width="60"
                  height="10"
                  rx="2"
                  className="fill-blue-600/30 dark:fill-blue-300/40"
                />

                <rect
                  x="180"
                  y="35"
                  width="60"
                  height="50"
                  rx="3"
                  className="fill-green-600/30 dark:fill-green-300/40"
                />
              </svg>
            </div>
          </div>
          {/* Text Content Side */}
          <div className="md:pl-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Specialized Solutions For:
            </h3>

            <div className="mb-8">
              <h4 className="flex items-center text-xl font-semibold text-blue-600 dark:text-blue-300 mb-3">
                <CheckCircleIcon className="w-6 h-6 mr-2" />
                Manufacturing & Factories
              </h4>
              <p className="text-gray-700 dark:text-gray-300 pl-8">
                Custom internal tooling to streamline production processes,
                manage workflow, and increase productivity. From inventory
                management to production line monitoring and maintenance
                scheduling.
              </p>
            </div>

            <div className="mb-8">
              <h4 className="flex items-center text-xl font-semibold text-green-600 dark:text-green-300 mb-3">
                <CheckCircleIcon className="w-6 h-6 mr-2" />
                Retail & Store Management
              </h4>
              <p className="text-gray-700 dark:text-gray-300 pl-8">
                Feature-rich, specialized systems to manage every aspect of your
                store. Inventory tracking, supplier management, Point of Sale,
                customer relationships, all tailored to your specific business
                needs.
              </p>
            </div>

            <div>
              <h4 className="flex items-center text-xl font-semibold text-blue-600 dark:text-blue-300 mb-3">
                <CheckCircleIcon className="w-6 h-6 mr-2" />
                Startups & Small Businesses
              </h4>
              <p className="text-gray-700 dark:text-gray-300 pl-8">
                Scalable solutions that grow with your business. We help
                startups create custom applications that solve specific
                challenges and provide a competitive edge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
