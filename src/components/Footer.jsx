import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socialLinks = [
  { href: "https://github.com/ADITYA-SM-01", icon: <FaGithub />, label: "GitHub" },
  { href: "https://www.linkedin.com/in/aditya-sm-eee-ug/", icon: <FaLinkedin />, label: "LinkedIn" },
  { href: "mailto:official.information.app@gmail.com", icon: <FaEnvelope />, label: "Email" },
];

const Footer = () => {
  return (
    <footer className="relative w-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 py-16 px-8 md:px-16 lg:px-24 text-white overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h3 className="font-zentry text-2xl font-bold bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              ADITYA SM
            </h3>
            <p className="text-center font-general text-xs text-violet-100 md:text-left max-w-xs">
              Building the future of intelligent systems, one project at a time.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-4">
            <p className="font-general text-sm uppercase tracking-wider text-violet-200">
              Connect With Me
            </p>
            <div className="flex justify-center gap-6">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:scale-110 hover:shadow-lg hover:shadow-violet-500/50"
                >
                  <span className="text-xl text-white transition-colors duration-300 group-hover:text-violet-600">
                    {link.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <nav className="flex flex-wrap justify-center gap-4 font-general text-sm md:justify-end">
              <a href="#about" className="text-violet-100 transition-colors duration-300 hover:text-yellow-300">
                About
              </a>
              <a href="#projects" className="text-violet-100 transition-colors duration-300 hover:text-yellow-300">
                Projects
              </a>
              <a href="#skills" className="text-violet-100 transition-colors duration-300 hover:text-yellow-300">
                Skills
              </a>
              <a href="#contact" className="text-violet-100 transition-colors duration-300 hover:text-yellow-300">
                Contact
              </a>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center font-general text-xs text-violet-200 md:text-left">
            © {new Date().getFullYear()} Aditya SM. Crafted with passion and code.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
