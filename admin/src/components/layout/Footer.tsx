import Link from "next/link";
import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#111111] text-zinc-400 pb-10 pt-16 mt-16">
    <div className="container-ismart">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-heading text-sm font-bold text-white">Bazar Mela Admin</span>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
            Internal platform management portal. Restricted to authorised Bazar Mela team members only.
          </p>
        </div>

        <div>
          <h4 className="mb-5 font-heading text-sm font-bold text-white">Quick Access</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/admin" className="hover:text-primary transition-colors">Dashboard</Link></li>
            <li><Link href="/admin-portal" className="hover:text-primary transition-colors">Admin Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-heading text-sm font-bold text-white">Support</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li className="text-zinc-300">it@bazarmela.in</li>
            <li className="text-zinc-300">Internal Ext: 100</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs font-medium text-zinc-500">
        © 2025 Bazar Mela Wholesale Commerce Pvt. Ltd. · Internal Use Only
      </div>
    </div>
  </footer>
);

export default Footer;
