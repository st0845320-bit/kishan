import { Sprout, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "फसल सिफारिश", href: "#" },
    { name: "रोग पहचान", href: "#" },
    { name: "MSP दरें", href: "#" },
    { name: "सरकारी योजनाएं", href: "#" },
  ];

  const resources = [
    { name: "खेती गाइड", href: "#" },
    { name: "मौसम जानकारी", href: "#" },
    { name: "बाजार भाव", href: "#" },
    { name: "FAQ", href: "#" },
  ];

  return (
    <footer id="contact" className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-primary">
                <Sprout className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                किसान <span className="text-secondary">सहायक</span>
              </span>
            </div>
            <p className="text-primary-foreground/70 mb-6">
              भारतीय किसानों के लिए आधुनिक तकनीक का साथी। सही जानकारी, सही समय पर।
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Phone className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">त्वरित लिंक</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-lg mb-4">संसाधन</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">संपर्क करें</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">हेल्पलाइन</p>
                  <p className="font-medium">1800-180-1551</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">ईमेल</p>
                  <p className="font-medium">help@kisansahayak.in</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-primary-foreground/70">पता</p>
                  <p className="font-medium">कृषि भवन, नई दिल्ली</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © 2026 किसान सहायक. सर्वाधिकार सुरक्षित।
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-primary-foreground/60 text-sm hover:text-secondary transition-colors">
              गोपनीयता नीति
            </a>
            <a href="#" className="text-primary-foreground/60 text-sm hover:text-secondary transition-colors">
              नियम और शर्तें
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
