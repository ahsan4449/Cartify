import { LuLeaf } from 'react-icons/lu';
import { FiMail, FiPhone, FiGithub, FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-leaf-900 text-leaf-100 mt-20">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-leaf-400 to-leaf-600 rounded-xl flex items-center justify-center">
                <LuLeaf className="text-white text-lg" />
              </div>
              <span className="font-display font-bold text-xl text-white">GreenRoot</span>
            </div>
            <p className="text-leaf-300 text-sm leading-relaxed">
              Premium organic products sourced directly from certified organic farms.
              Delivering nature's best to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-leaf-300 hover:text-leaf-100 text-sm transition-colors">Home</Link>
              <Link to="/catalog" className="text-leaf-300 hover:text-leaf-100 text-sm transition-colors">Shop All</Link>
              <Link to="/cart" className="text-leaf-300 hover:text-leaf-100 text-sm transition-colors">My Cart</Link>
              <Link to="/profile" className="text-leaf-300 hover:text-leaf-100 text-sm transition-colors">My Account</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Categories</h4>
            <div className="flex flex-col gap-2">
              <span className="text-leaf-300 text-sm">Organic Fruits</span>
              <span className="text-leaf-300 text-sm">Organic Vegetables</span>
              <span className="text-leaf-300 text-sm">Dairy & Eggs</span>
              <span className="text-leaf-300 text-sm">Grains & Cereals</span>
              <span className="text-leaf-300 text-sm">Herbs & Spices</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:ahsan@greenroot.com" className="flex items-center gap-2 text-leaf-300 hover:text-leaf-100 text-sm transition-colors">
                <FiMail size={14} /> ahsan@greenroot.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-leaf-300 hover:text-leaf-100 text-sm transition-colors">
                <FiPhone size={14} /> +91-9876543210
              </a>
              <a href="https://github.com/ahsan" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-leaf-300 hover:text-leaf-100 text-sm transition-colors">
                <FiGithub size={14} /> github.com/ahsan
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-leaf-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-leaf-400 text-sm">
            © {new Date().getFullYear()} GreenRoot. All rights reserved.
          </p>
          <p className="text-leaf-400 text-sm flex items-center gap-1">
            Crafted with <FiHeart className="text-red-400" size={12} /> by <span className="text-leaf-200 font-semibold">Ahsan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
