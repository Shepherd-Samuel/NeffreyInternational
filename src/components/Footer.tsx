const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Neffrey International Limited</h3>
            <p className="text-white/80 leading-relaxed">
              Building with Strength and Integrity. Your trusted construction partner for
              sustainable, modern, and professional projects.
            </p>
          </div>

{/* Quick Links */}
<div>
  <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
  <ul className="space-y-2">
    {[
      { name: "Home", icon: "house-fill" },
      { name: "About Us", icon: "info-circle-fill" },
      { name: "Services", icon: "gear-fill" },
      { name: "Projects", icon: "briefcase-fill" },
      { name: "Contact", icon: "chat-dots-fill" },
    ].map(({ name, icon }, i) => (
      <li key={i} className="flex items-center gap-2">
        <i className={`bi bi-${icon} text-white`}></i>
        <a
          href={`#${name.toLowerCase().replace(" ", "")}`}
          className="text-white/80 hover:text-white transition-colors duration-300"
        >
          {name}
        </a>
      </li>
    ))}
  </ul>
</div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-white/80">
              <li>Excavation Services</li>
              <li>Dumping Services</li>
              <li>Construction Materials</li>
              <li>Construction Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-center gap-2">
                <i className="bi bi-telephone-fill text-white"></i> +254 724 700 775
              </li>
              <li className="flex items-center gap-2">
                <i className="bi bi-envelope-fill text-white"></i> info@neffreyintl.com
              </li>
              <li className="flex items-center gap-2">
                <i className="bi bi-geo-alt-fill text-white"></i> Nairobi, Kenya
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              {[
                { icon: "facebook", href: "#" },
                { icon: "instagram", href: "#" },
                { icon: "linkedin", href: "#" },
                { icon: "twitter", href: "#" },
              ].map(({ icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transform hover:scale-110 transition-all duration-300"
                >
                  <i className={`bi bi-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6 text-center text-white/80 text-sm">
          <p>&copy; {currentYear} Neffrey International Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
