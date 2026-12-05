import { Link } from "react-router-dom";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { MdAddIcCall } from "react-icons/md";

function Footer() {
  return (
    <footer className="border-t py-12 px-3">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0 ">
        <div>
          <h3 className="text-lg text-gray-800 mb-4 ">News Letter</h3>
          <p className="text-gray-500 mb-4">
            Be the updated with the latest news and offers.
          </p>
          <p className="font-medium text-sm text-gray-600 mb-6">
            10% off on your first purchase
          </p>

          {/* News letter form  */}
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email."
              className="p-3 w-full text-sm border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4 ">Shop</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link
                to="/collections/all?gender=men"
                className="hover:text-gray-500 transition-colors"
              >
                Men Wear
              </Link>
            </li>
            <li>
              <Link
                to="/collections/all?gender=women"
                className="hover:text-gray-500 transition-colors"
              >
                Women Wear
              </Link>
            </li>
            <li>
              <Link
                to="/collections/all?category=top wear"
                className="hover:text-gray-500 transition-colors"
              >
                Top Wear
              </Link>
            </li>
            <li>
              <Link
                to="/collections/all?category=bottom wear"
                className="hover:text-gray-500 transition-colors"
              >
                Bottom Wear
              </Link>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4 ">Support</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link
                to="/contact"
                className="hover:text-gray-500 transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-gray-500 transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link
                to="/shipping-policy"
                className="hover:text-gray-500 transition-colors"
              >
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link
                to="/return-policy"
                className="hover:text-gray-500 transition-colors"
              >
                Returns Policy
              </Link>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                className="hover:text-gray-500 transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4">Follow Us</h3>
          <div className="flex items-center space-x-4 mb6">
            <a
              href="https://www.facebook.com/himanshu.kansotiya"
              target="_blank"
              rel="noopener norefferer"
              className="hover:text-gray-500"
            >
              <FaFacebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/himanshuk_1112/"
              target="_blank"
              rel="noopener norefferer"
              className="hover:text-gray-500"
            >
              <FaInstagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/himanshu-kansotia-55060217b/"
              target="_blank"
              rel="noopener norefferer"
              className="hover:text-gray-500"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href="https://x.com/himanshukansot1"
              target="_blank"
              rel="noopener norefferer"
              className="hover:text-gray-500"
            >
              <BsTwitterX className="h-5 w-5" />
            </a>
          </div>
          <p className="text-gray-900 py-2 mt-3">Call Us</p>
          <p>
            <MdAddIcCall className="inline-block mr-2" /> +91-9899978437
          </p>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6 ">
        <p className="text-gray-500 text-sm tracking-tighter text-center">
          © 2026 Himanshu Kansotia. All Rights Reserved. | MCA Capstone Project
          (Uttaranchal University)
        </p>
      </div>
    </footer>
  );
}

export default Footer;
