import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function SocialMedia() {
  return (
    <div>
      <div className="social mt-5">
        <ul className="flex items-center justify-center gap-3 md:items-start md:justify-start">
          <li className="rounded-sm border border-gray-400 p-1.5 transition-all duration-200 hover:scale-105 dark:border-[#00ABF1]">
            <a
              href="https://www.linkedin.com/in/sonjoy-kumar-337126255/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin color="#0077B5" size="25" />
            </a>
          </li>
          <li className="rounded-sm border border-gray-400 p-1.5 transition-all duration-200 hover:scale-105 dark:border-[#00ABF1]">
            <a
              href="https://github.com/sksonjoykumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size="25" />
            </a>
          </li>
          <li className="rounded-sm border border-gray-400 p-1.5 transition-all duration-200 hover:scale-105 dark:border-[#00ABF1]">
            <a
              href="https://www.facebook.com/sksonjoykumar111"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook color="#1877F2" size="25" />
            </a>
          </li>
          <li className="rounded-sm border border-gray-400 p-1.5 transition-all duration-200 hover:scale-105 dark:border-[#00ABF1]">
            <a
              href="https://www.instagram.com/sksonjoykumar111/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram color="#E1306C" size="25" />
            </a>
          </li>

          <li className="rounded-sm border border-gray-400 p-1.5 transition-all duration-200 hover:scale-105 dark:border-[#00ABF1]">
            <a
              href="https://twitter.com/sksonjoykumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter size="25" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SocialMedia;
