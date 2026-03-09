import {
  Flower2,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Heart,
} from "lucide-react";

const Footer = () => {
  const handleNavigate = (path) => {
    console.log(`Navigate to: ${path}`);
  };

  return (
    <footer className="mt-auto text-white bg-gradient-to-b from-amber-900 to-amber-950">
      {/* Main Footer Content */}
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🧅</span>
              <h3 className="text-2xl font-bold">Big Onion Store</h3>
            </div>
            <p className="mb-4 text-sm text-amber-200">
              Premium quality big onion products delivered to your doorstep.
              Experience the finest big onion from around the world.
            </p>
            <div className="flex gap-3">
              <button className="flex items-center justify-center w-10 h-10 transition-colors rounded-full bg-amber-800 hover:bg-amber-700">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 transition-colors rounded-full bg-amber-800 hover:bg-amber-700">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 transition-colors rounded-full bg-amber-800 hover:bg-amber-700">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 transition-colors rounded-full bg-amber-800 hover:bg-amber-700">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-amber-300">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigate("/")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/products")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/about")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/contact")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/faq")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-amber-300">
              Customer Service
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigate("/orders")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/shipping")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/returns")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Returns Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/privacy")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/terms")}
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-amber-300">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-amber-200">
                  123 Saffron Street
                  <br />
                  Spice District, SD 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="flex-shrink-0 w-5 h-5 text-amber-400" />
                <a
                  href="tel:+1234567890"
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="flex-shrink-0 w-5 h-5 text-amber-400" />
                <a
                  href="mailto:info@saffronstore.com"
                  className="text-sm transition-colors text-amber-200 hover:text-white"
                >
                  info@saffronstore.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-800">
        <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-center text-amber-300 md:text-left">
              © 2026 Big Onion Store. All rights reserved.
            </p>
          
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
