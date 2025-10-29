export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 bg-gradient-to-br from-gray-950 to-gray-900 overflow-hidden">
      {/* Background Pattern - Enhanced with animations */}
      <div className="absolute inset-0">
        <div className="absolute -top-64 -right-64 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-96 -left-64 w-[40rem] h-[40rem] rounded-full bg-green-700/20 blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full bg-blue-700/10 blur-2xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-green-600/10 blur-2xl animate-float-delay"></div>
        {/* Background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="md:w-1/2">
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                <span className="text-blue-600 dark:text-blue-300">
                  World Of Open Code
                </span>
                <br />
                <span className="text-3xl md:text-4xl lg:text-5xl">
                  Building solutions that matter
                </span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
                We specialize in creating powerful, functional applications for
                web, windows, and server environments. Tailored solutions that
                transform your workflow and boost productivity.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#services"
                  className="px-8 py-3 border border-blue-600 dark:border-blue-300 text-blue-600 dark:text-blue-300 hover:bg-blue-600/10 dark:hover:bg-blue-300/10 font-medium rounded-md transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>

          {/* Hero Image/SVG */}
          <div className="md:w-1/2 relative">
            <div className="w-full aspect-square max-w-md mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 400 300"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient
                    id="heroBlueGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0066cc" />
                    <stop offset="100%" stopColor="#004080" />
                  </linearGradient>
                  <linearGradient
                    id="heroGreenGradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#00aa66" />
                    <stop offset="100%" stopColor="#006644" />
                  </linearGradient>
                  <linearGradient
                    id="heroBlueGreenGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0066cc" />
                    <stop offset="50%" stopColor="#00aa66" />
                    <stop offset="100%" stopColor="#004080" />
                  </linearGradient>
                </defs>

                {/* Centered logo group */}
                <g transform="translate(200, 120)">
                  {/* Main hexagon */}
                  <polygon
                    points="0,85 74,42.5 74,-42.5 0,-85 -74,-42.5 -74,42.5"
                    fill="url(#heroBlueGradient)"
                    opacity="0.9"
                  />

                  {/* Offset hexagons */}
                  <polygon
                    points="37,105 111,62.5 111,-22.5 37,-65 -37,-22.5 -37,62.5"
                    fill="url(#heroGreenGradient)"
                    opacity="0.8"
                  />
                  <polygon
                    points="-37,105 37,62.5 37,-22.5 -37,-65 -111,-22.5 -111,62.5"
                    fill="url(#heroBlueGreenGradient)"
                    opacity="0.7"
                  />

                  {/* Additional smaller hexagons for more visual interest */}
                  <polygon
                    points="0,40 35,20 35,-20 0,-40 -35,-20 -35,20"
                    fill="url(#heroBlueGradient)"
                    opacity="0.5"
                  />
                  <polygon
                    points="18,50 53,30 53,-10 18,-30 -17,-10 -17,30"
                    fill="url(#heroGreenGradient)"
                    opacity="0.4"
                  />
                  <polygon
                    points="-18,50 17,30 17,-10 -18,-30 -53,-10 -53,30"
                    fill="url(#heroBlueGreenGradient)"
                    opacity="0.3"
                  />
                </g>
              </svg>
            </div>

            {/* Floating elements */}
            <div className="absolute top-5 right-10 w-16 h-16 bg-blue-600 dark:bg-blue-300 rounded-lg rotate-12 shadow-lg animate-float"></div>
            <div className="absolute bottom-8 left-8 w-20 h-20 bg-green-600 dark:bg-green-300 rounded-lg -rotate-12 shadow-lg animate-float-delay"></div>
            <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-blue-800 dark:bg-blue-600 rounded-full shadow-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
