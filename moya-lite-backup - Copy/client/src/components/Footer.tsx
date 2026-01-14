import { Droplets, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 pt-16 pb-8">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Droplets className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold font-display">MOYA LITE</span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              Premium drinking water crafted for purity, health, and refreshment. 
              Join the hydration revolution today.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Process</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#order" className="hover:text-primary transition-colors">Order Now</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Contact</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li>support@moyalite.com</li>
              <li>+91 98765 43210</li>
              <li>123 Industrial Area,<br/>New Delhi, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Moya Lite — Premium Drinking Water. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
