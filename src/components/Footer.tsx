import Image from "next/image";
import Link from "next/link";
import { product } from "@/lib/data";

const paymentMethods = [
  { name: "Visa", src: "/visa.png" },
  { name: "Mastercard", src: "/mastercard.png" },
  { name: "American Express", src: "/american-express.png" },
  { name: "Apple Pay", src: "/apple-pay.png" },
  { name: "Google Pay", src: "/google-pay.png" },
];

const footerLinks = {
  shop: [
    { label: "All Products", href: "/product" },
    { label: "Kids Collection", href: "/product" },
    { label: "Adult Collection", href: "/product" },
  ],
  support: [
    { label: "FAQ", href: "#faq" },
    { label: "Shipping Info", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Reviews", href: "#reviews" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-gradient-to-b from-amber-50 to-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-xl">
                <Image
                  src="/logo.png"
                  alt="DinoCosplay"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                Dino<span className="text-orange-500">Cosplay</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm font-medium text-slate-500 leading-relaxed">
              Premium dinosaur onesies for the whole family. Creating memories that last a lifetime.
            </p>
            {/* Payment Methods */}
            <div className="mt-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                We Accept
              </p>
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="relative h-9 w-14 bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden transition-all duration-200 hover:border-orange-300 hover:shadow-md hover:-translate-y-0.5"
                    title={method.name}
                  >
                    <Image
                      src={method.src}
                      alt={method.name}
                      fill
                      className="object-contain p-1.5"
                      sizes="56px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-500 hover:text-orange-500 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-500 hover:text-orange-500 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-500 hover:text-orange-500 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              © {new Date().getFullYear()} {product.name} INC. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                SSL Secure
              </span>
              <div className="flex gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <a href="#" className="transition-colors duration-200 hover:text-orange-500">Privacy</a>
                <a href="#" className="transition-colors duration-200 hover:text-orange-500">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
