import { Link } from 'react-router-dom';
import { LuLeaf, LuTruck, LuShieldCheck, LuRecycle } from 'react-icons/lu';
import { FiArrowRight } from 'react-icons/fi';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="relative bg-gradient-to-br from-leaf-900 via-leaf-800 to-leaf-950 min-h-[85vh] flex items-center">
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-leaf-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-earth-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-leaf-600/5 rounded-full blur-3xl" />

        <div className="page-container relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-leaf-500/15 border border-leaf-500/20 rounded-full mb-6">
                <LuLeaf className="text-leaf-400" size={14} />
                <span className="text-leaf-300 text-sm font-medium">100% Certified Organic</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                Nature's Best,
                <br />
                <span className="bg-gradient-to-r from-leaf-300 via-leaf-400 to-earth-400 bg-clip-text text-transparent">
                  Delivered Fresh
                </span>
              </h1>

              <p className="text-leaf-200/80 text-lg sm:text-xl max-w-lg leading-relaxed mb-8">
                Discover premium organic products sourced directly from certified farms.
                Fresh, healthy, and sustainably grown — just the way nature intended.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/catalog" className="inline-flex items-center gap-2 bg-gradient-to-r from-leaf-500 to-leaf-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-leaf-600 hover:to-leaf-700 transition-all duration-300 shadow-2xl shadow-leaf-500/30 hover:-translate-y-1">
                  Shop Now <FiArrowRight size={20} />
                </Link>
                <Link to="/catalog" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-semibold text-lg border border-white/15 hover:bg-white/20 transition-all duration-300">
                  Browse Catalog
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 pt-8 border-t border-leaf-700/30">
                <div>
                  <p className="font-display text-3xl font-bold text-white">500+</p>
                  <p className="text-leaf-400 text-sm">Products</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">50+</p>
                  <p className="text-leaf-400 text-sm">Farms</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">10K+</p>
                  <p className="text-leaf-400 text-sm">Happy Customers</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-[450px] h-[450px] rounded-full bg-gradient-to-br from-leaf-600/30 to-earth-500/20 flex items-center justify-center animate-float">
                  <img
                    src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500"
                    alt="Organic Produce"
                    className="w-[380px] h-[380px] rounded-full object-cover shadow-2xl border-4 border-leaf-500/20"
                  />
                </div>
                {/* Floating badges */}
                <div className="absolute top-8 -left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-2">
                    <LuLeaf className="text-leaf-500" size={20} />
                    <span className="font-semibold text-bark-800 text-sm">100% Organic</span>
                  </div>
                </div>
                <div className="absolute bottom-12 -right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    <LuTruck className="text-earth-500" size={20} />
                    <span className="font-semibold text-bark-800 text-sm">Free Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="bg-white border-b border-leaf-100">
        <div className="page-container py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: LuLeaf, title: 'Certified Organic', desc: 'All products verified' },
              { icon: LuTruck, title: 'Fast Delivery', desc: 'Free on orders $25+' },
              { icon: LuShieldCheck, title: 'Quality Assured', desc: 'Farm to table fresh' },
              { icon: LuRecycle, title: 'Eco Packaging', desc: '100% biodegradable' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-xl bg-leaf-50 flex items-center justify-center group-hover:bg-leaf-100 transition-colors">
                  <item.icon className="text-leaf-600" size={22} />
                </div>
                <div>
                  <p className="font-semibold text-bark-800 text-sm">{item.title}</p>
                  <p className="text-bark-400 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
