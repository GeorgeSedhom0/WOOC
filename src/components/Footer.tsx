export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        {/* Logo and About */}
        <div className="flex flex-col lg:flex-row justify-between mb-8">
          <div className="mb-8 lg:mb-0 lg:w-1/3 pr-8">
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                WORLD OF OPEN CODE
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Specialized in building functional applications and databases for
              businesses of all sizes. We transform workflows with tailored
              solutions.
            </p>
          </div>

          {/* Service Links */}
          <div className="mb-8 lg:mb-0 lg:w-1/4">
            <h3 className="text-gray-900 dark:text-white font-bold mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Web Applications
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Desktop Apps
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Server Solutions
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  AI Integration
                </a>
              </li>
            </ul>
          </div>

          {/* Industries Links */}
          <div className="mb-8 lg:mb-0 lg:w-1/4">
            <h3 className="text-gray-900 dark:text-white font-bold mb-4">
              Industries
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <a
                  href="#specialties"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Manufacturing
                </a>
              </li>
              <li>
                <a
                  href="#specialties"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Retail
                </a>
              </li>
              <li>
                <a
                  href="#specialties"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Startups
                </a>
              </li>
              <li>
                <a
                  href="#specialties"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Small Businesses
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:w-1/6">
            <h3 className="text-gray-900 dark:text-white font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <a
                  href="#"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#approach"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Our Approach
                </a>
              </li>
              <li>
                <a
                  href="#case-studies"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact and Legal */}
          <div className="lg:w-1/3">
            <h3 className="text-gray-900 dark:text-white font-bold mb-4">
              Contact & Legal
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Sadat City, Egypt
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <a
                  href="/privacy-policy" // Placeholder link
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service" // Placeholder link
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 dark:bg-gray-700 my-8"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-700 dark:text-gray-400 text-sm">
            © {currentYear} World of Open Code. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
