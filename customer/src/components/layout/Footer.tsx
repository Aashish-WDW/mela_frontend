import Link from "next/link";

const Footer = () => (
  <footer className="bg-[#111111] text-zinc-400 pb-12 pt-20 mt-20">
    <div className="container-ismart">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="Bazar Mela" className="h-10 w-auto object-contain" />
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mb-6">
            B2B Wholesale Commerce Platform. Connecting vendors and shopkeepers with transparent pricing and reliable delivery across the country.
          </p>
          
          <div className="flex flex-col gap-3 mt-8">
             <h4 className="font-heading text-xs font-bold text-white tracking-wide uppercase">Download the App</h4>
             <Link href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3 shadow-sm transition-all hover:bg-white/10 hover:border-white/20 active:scale-[0.97]">
               <svg className="h-7 w-7" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                 <path fill="#4CAF50" d="M48 59.49v393c0 17.4 18.74 28.15 33.29 19.2l400-196.5c14.55-9.04 14.55-29.37 0-38.41L81.29 40.29C66.74 31.34 48 42.09 48 59.49z"/>
                 <path fill="#F1F8E9" d="M273.38 256L48 452.49V59.49L273.38 256z" opacity=".2"/>
                 <path fill="#4CAF50" d="M48 59.49L281.34 256 48 452.51v-393z" opacity=".12"/>
                 <path fill="#FFCA28" d="M481.29 236.09L393.56 188l-120.18 68 120.18 68 87.73-48.09a22.29 22.29 0 000-39.82z"/>
                 <path fill="#F44336" d="M48 452.49c0 17.4 18.74 28.15 33.29 19.2l344.27-169.19-120.18-68z"/>
                 <path fill="#4CAF50" d="M81.29 40.29L425.56 209.49 305.38 277.49 48 59.49c0-17.4 14.89-27.16 33.29-19.2z"/>
               </svg>
               <div className="flex flex-col text-left">
                 <span className="text-[10px] font-medium leading-none text-zinc-400">GET IT ON</span>
                 <span className="font-bold leading-none mt-1 text-sm text-white">Google Play</span>
               </div>
             </Link>
          </div>
        </div>
        
        {/* Quick Links */}
        <div>
          <h4 className="mb-6 font-heading text-sm font-bold text-white">Quick Links</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/customer/app" className="hover:text-primary transition-colors">Buyer Workspace</Link></li>
            <li><Link href="/browse" className="hover:text-primary transition-colors">Browse Catalogue</Link></li>
            <li><Link href="/orders" className="hover:text-primary transition-colors">My Orders</Link></li>
            <li><Link href="/cart" className="hover:text-primary transition-colors">Cart</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </div>
        
        {/* For Vendors */}
        <div>
          <h4 className="mb-6 font-heading text-sm font-bold text-white">For Vendors</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/sell" className="hover:text-primary transition-colors">Sell on Bazar Mela</Link></li>
          </ul>
        </div>
        
        {/* Support */}
        <div>
          <h4 className="mb-6 font-heading text-sm font-bold text-white">Support</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li className="flex items-center gap-2 text-zinc-300">1800-123-4567</li>
            <li className="flex items-center gap-2 text-zinc-300">support@bazarmela.in</li>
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
