import Link from "next/link";
import Image from "next/image";
import { siteContent } from "@/constants/site-content";

function getSocialIcon(iconName: string) {
  switch (iconName.toLowerCase()) {
    case "facebook":
      return (
        <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      );
    case "instagram":
      return (
        <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
        </svg>
      );
    case "twitter":
      return (
        <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      );
    case "youtube":
      return (
        <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
        </svg>
      );
    default:
      return null;
  }
}

export function SiteFooter() {
  return (
    <footer className="relative mt-12 overflow-hidden bg-[#2a050c] text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      {/* Decorative top border glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D7A347]/40 to-transparent" />
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(177,30,36,0.12),_transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col gap-4">
            <Link href="/" prefetch={false} className="inline-flex h-11 w-11 items-center justify-center shrink-0">
              <Image
                src="/images/short_logo.png"
                alt={`${siteContent.brand.name} Logo`}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 object-contain transition-transform hover:scale-105"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Create beautiful, professional marriage biodata online for free. Choose from modern templates and download as PDF.
            </p>
            <div className="flex items-center gap-2 mt-2">
              {siteContent.socialMedia.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:text-[#D7A347] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{item.name}</span>
                  {getSocialIcon(item.icon)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Product */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#D7A347] mb-4">Product</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/#builder" className="hover:text-white transition-colors">Create Biodata</Link></li>
              <li><Link href="/templates" className="hover:text-white transition-colors">Templates</Link></li>
              <li><Link href="/premium-templates" className="hover:text-white transition-colors">Premium Collection</Link></li>
              <li><Link href="/hindi-biodata" className="hover:text-white transition-colors">Hindi Biodata</Link></li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#D7A347] mb-4">Categories</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/biodata-for-boy" className="hover:text-white transition-colors">Biodata for Boy</Link></li>
              <li><Link href="/biodata-for-girl" className="hover:text-white transition-colors">Biodata for Girl</Link></li>
              <li><Link href="/marriage-biodata-format" className="hover:text-white transition-colors">Marriage Biodata Format</Link></li>
              <li><Link href="/marriage-biodata-pdf" className="hover:text-white transition-colors">Marriage Biodata PDF</Link></li>
              <li><Link href="/community-marriage-biodata-formats" className="hover:text-white transition-colors">Community Formats</Link></li>
              <li><Link href="/second-marriage-biodata-format" className="hover:text-white transition-colors">Second Marriage Biodata</Link></li>
            </ul>
          </div>

          {/* Column 4: Support & Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#D7A347] mb-4">Support & Legal</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

        </div>
        
        {/* Popular Searches / Keyword Section for SEO */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-6 text-center lg:text-left">Popular Matrimonial Searches</h2>
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-4 text-xs text-slate-300 [&_a]:py-1 [&_a]:inline-block">
            <Link href="/" className="hover:text-[#D7A347] transition-colors">Marriage Biodata</Link>
            <Link href="/marriage-biodata-format" className="hover:text-[#D7A347] transition-colors">Marriage Biodata Format</Link>
            <Link href="/biodata-for-marriage" className="hover:text-[#D7A347] transition-colors">Biodata for Marriage</Link>
            <Link href="/shaadi-biodata" className="hover:text-[#D7A347] transition-colors">Shaadi Biodata</Link>
            <Link href="/matrimonial-biodata" className="hover:text-[#D7A347] transition-colors">Matrimonial Biodata</Link>
            <Link href="/templates" className="hover:text-[#D7A347] transition-colors">Wedding Biodata</Link>
            <Link href="/blank-biodata-for-marriage-pdf" className="hover:text-[#D7A347] transition-colors">Blank Biodata for Marriage PDF</Link>
            <Link href="/marriage-biodata-download" className="hover:text-[#D7A347] transition-colors">Marriage Biodata Download</Link>
            <Link href="/biodata-for-marriage" className="hover:text-[#D7A347] transition-colors">Bio data for Marriage</Link>
            <Link href="/marriage-biodata-format" className="hover:text-[#D7A347] transition-colors">Marriage CV Format</Link>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-4 text-xs text-slate-300 mt-4 [&_a]:py-1 [&_a]:inline-block">
            <Link href="/marriage-biodata-template" className="hover:text-[#D7A347] transition-colors">Marriage Biodata Template</Link>
            <Link href="/#builder" className="hover:text-[#D7A347] transition-colors">Marriage Biodata Maker</Link>
            <Link href="/templates" className="hover:text-[#D7A347] transition-colors">Free Marriage Biodata Template</Link>
            <Link href="/#builder" className="hover:text-[#D7A347] transition-colors">Editable Marriage Biodata</Link>
            <Link href="/#builder" className="hover:text-[#D7A347] transition-colors">Online Marriage Biodata</Link>
            <Link href="/marriage-biodata-format-in-word" className="hover:text-[#D7A347] transition-colors">Marriage Biodata Format in Word</Link>
            <Link href="/marriage-biodata-format" className="hover:text-[#D7A347] transition-colors">Simple Marriage Biodata Format</Link>
            <Link href="/modern-marriage-biodata-template" className="hover:text-[#D7A347] transition-colors">Modern Marriage Biodata</Link>
            <Link href="/elegant-marriage-biodata-design" className="hover:text-[#D7A347] transition-colors">Elegant Marriage Biodata</Link>
            <Link href="/royal-marriage-biodata-template" className="hover:text-[#D7A347] transition-colors">Royal Marriage Biodata</Link>
            <Link href="/attractive-bio-data-for-marriage" className="hover:text-[#D7A347] transition-colors">Attractive Marriage Biodata</Link>
            <Link href="/marriage-biodata-with-photo" className="hover:text-[#D7A347] transition-colors">Marriage Biodata With Photo</Link>
            <Link href="/community-marriage-biodata-formats" className="hover:text-[#D7A347] transition-colors">Hindu &amp; Muslim Biodata Formats</Link>
            <Link href="/second-marriage-biodata-format" className="hover:text-[#D7A347] transition-colors">Second Marriage Biodata</Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-300 text-center md:text-left">
            &copy; {new Date().getFullYear()} {siteContent.brand.name}. Made with precision for beautiful matching.
          </p>
          <div className="flex gap-6 text-xs text-slate-300">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
