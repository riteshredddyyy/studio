import Link from 'next/link';
import { TwitterIcon, InstagramIcon, FacebookIcon } from '@/components/icons';

const footerLinks = [
  { href: '#', label: 'About' },
  { href: '#', label: 'Contact' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-black py-8 text-muted-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-headline text-2xl font-bold tracking-tight">
              UNCLOUD
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Twitter">
              <TwitterIcon className="h-5 w-5 hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <InstagramIcon className="h-5 w-5 hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <FacebookIcon className="h-5 w-5 hover:text-primary" />
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Uncloud. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
