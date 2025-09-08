import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa"
import { Home } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-orange-500 p-2 rounded-full">
              <Home className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-orange-600">GujaratPlots</h2>
              <p className="text-xs text-gray-500">Land Marketplace</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">
            Gujarat’s premier platform for buying, selling, and renting land and plots.
            Connecting property seekers with verified agents across all districts.
          </p>
          <div className="space-y-2">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 hover:underline"
            >
              <Phone size={16} className="text-orange-600" /> +91 98765 43210
            </a>

            <a
              href="mailto:info@gujaratplots.in"
              className="flex items-center gap-2 hover:underline"
            >
              <Mail size={16} className="text-orange-600" /> info@gujaratplots.in
            </a>

             <p className="flex items-center gap-2">
              <MapPin size={16} className="text-orange-600" /> Ahmedabad, Gujarat, India
            </p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/buy">Buy Land</Link></li>
            <li><Link href="/sell">Sell Property</Link></li>
            <li><Link href="/rent">Rent Land</Link></li>
            <li><Link href="/agents">Property Agents</Link></li>
            <li><Link href="/trends">Market Trends</Link></li>
            <li><Link href="/guides">Investment Guide</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Popular Cities</h3>
          <ul className="space-y-2">
            <li><Link href="/gujarat/ahmedabad">Ahmedabad</Link></li>
            <li><Link href="/gujarat/surat">Surat</Link></li>
            <li><Link href="/gujarat/vadodara">Vadodara</Link></li>
            <li><Link href="/gujarat/rajkot">Rajkot</Link></li>
            <li><Link href="/gujarat/bhavnagar">Bhavnagar</Link></li>
            <li><Link href="/gujarat/gandhinagar">Gandhinagar</Link></li>
            <li><Link href="/gujarat/jamnagar">Jamnagar</Link></li>
            <li><Link href="/gujarat/kutch">Kutch</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Legal & Support</h3>
          <ul className="space-y-2 mb-6">
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li><Link href="/rera">RERA Compliance</Link></li>
            <li><Link href="/disclaimer">Disclaimer</Link></li>
          </ul>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-3">
            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-orange-500 hover:text-white"><FaFacebookF size={16} /></a>
            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-orange-500 hover:text-white"><FaTwitter size={16} /></a>
            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-orange-500 hover:text-white"><FaInstagram size={16} /></a>
            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-orange-500 hover:text-white"><FaLinkedinIn size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 py-4 text-sm text-gray-500 flex justify-between px-4 max-w-6xl mx-auto">
        <p>© {new Date().getFullYear()} GujaratPlots.in. All rights reserved. RERA Registration: RERA/GJ/2024/001</p>
        <p>Made with <span className="text-red-500">❤</span> for Gujarat&apos;s real estate community</p>
      </div>
    </footer>
  )
}