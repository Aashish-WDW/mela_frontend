import Link from "next/link";

const Footer = () => (
  <footer className="bg-[#111111] text-zinc-400 pb-12 pt-20 mt-20">
    <div className="container-ismart">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="Bazar Mela" className="h-10 w-auto object-contain" />
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mb-6">
            B2B Wholesale Commerce Platform. Connecting vendors and shopkeepers with transparent pricing and reliable delivery across the country.
          </p>
        </div>

        {/* Vendor Links */}
        <div>
          <h4 className="mb-6 font-heading text-sm font-bold text-white">Vendor Portal</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/vendor" className="hover:text-primary transition-colors">Dashboard</Link></li>
            <li><Link href="/vendor-portal" className="hover:text-primary transition-colors">About the Portal</Link></li>
            <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing & Commission</Link></li>
            <li><Link href="/sell" className="hover:text-primary transition-colors">Start Selling</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="mb-6 font-heading text-sm font-bold text-white">Support</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li className="flex items-center gap-2 text-zinc-300">1800-123-4567</li>
            <li className="flex items-center gap-2 text-zinc-300">vendors@bazarmela.in</li>
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-16 border-t border-white/5 pt-8 text-center text-xs font-medium text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© 2025 Bazar Mela Wholesale Commerce Pvt. Ltd. All rights reserved.</span>
        <span>GSTIN: 36AABCI1234F1Z5</span>
      </div>
    </div>
  </footer>
);

export default Footer;
