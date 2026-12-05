import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

function TopBar() {
  return (
    <div className="bg-amber-600 text-white ">
      <div className="container mx-auto flex  justify-between items-center py-1.5 px-4">
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="https://www.facebook.com/himanshu.kansotiya"
            className="hover:text-gray-300 "
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/himanshuk_1112/"
            className="hover:text-gray-300 "
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/himanshu-kansotia-55060217b/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 "
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
          <a
            href="https://x.com/himanshukansot1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 "
          >
            <BsTwitterX className="h-4 w-4" />
          </a>
        </div>
        <div className="text-sm text-center flex-grow">
          <span>
            10% Discount on First Purchase | Free Shipping above 999/-
          </span>
        </div>

        <div className="hidden md:block text-sm">
          <a href="tel:+91-9899978437" className="hover:text-gray-300">
            +91-9899978437
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
