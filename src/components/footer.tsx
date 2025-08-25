import Link from "next/link";
import { Mountain, Twitter, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2 font-bold mb-4" prefetch={false}>
              <Mountain className="h-6 w-6 text-primary" />
              <span className="text-xl font-headline">StaySavvy</span>
            </Link>
            <p className="text-sm text-muted-foreground">Your perfect stay, just a click away.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/properties" className="text-sm hover:text-primary transition-colors">Properties</Link></li>
              <li><Link href="/destinations" className="text-sm hover:text-primary transition-colors">AI Destinations</Link></li>
              <li><Link href="/profile" className="text-sm hover:text-primary transition-colors">My Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/faq" className="text-sm hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/support" className="text-sm hover:text-primary transition-colors">Support Center</Link></li>
            </ul>
          </div>
          <div>
             <h4 className="font-semibold mb-4">Follow Us</h4>
             <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
             </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} StaySavvy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
