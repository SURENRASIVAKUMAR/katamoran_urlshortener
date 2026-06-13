import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Link as LinkIcon, BarChart3, Shield, Zap, ArrowRight, Smartphone, Globe } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
};

const cardVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.4 } },
};

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <motion.section 
        className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4 relative"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 pointer-events-none"></div>

        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-sm font-semibold tracking-wide uppercase">Introducing Shortly 2.0</span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-tight">
          Shorten Your Links.<br />
          <span className="bg-gradient-to-r from-primary via-accent to-blue-500 bg-clip-text text-transparent">
            Expand Your Reach.
          </span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-secondary-text max-w-3xl mb-12 font-light">
          A premium URL shortener engineered for modern creators. Detailed analytics, custom aliases, and advanced tracking in a beautiful interface.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 mb-20 w-full sm:w-auto">
          <Link to="/register" className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-primary rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(139,92,246,0.4)]">
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
            <span className="relative flex items-center gap-2">Get Started for Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
          </Link>
          <Link to="/dashboard" className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-border hover:border-primary/50 bg-card hover:bg-card-hover transition-all text-lg font-medium hover:scale-105 active:scale-95">
            Go to Dashboard
          </Link>
        </motion.div>

        {/* Floating Mockup/Graphic element */}
        <motion.div 
          variants={itemVariants}
          className="relative w-full max-w-4xl h-48 md:h-64 rounded-t-3xl bg-gradient-to-t from-background to-card border-x border-t border-border/50 shadow-2xl overflow-hidden flex items-end justify-center"
        >
           <div className="w-[80%] h-[80%] bg-card rounded-t-2xl border-x border-t border-border shadow-2xl flex p-6 gap-4 opacity-80 relative">
              <div className="w-1/3 space-y-4">
                 <div className="h-4 bg-border rounded w-1/2"></div>
                 <div className="h-8 bg-border rounded w-full"></div>
                 <div className="h-20 bg-border/50 rounded w-full"></div>
              </div>
              <div className="w-2/3 h-full bg-border/30 rounded-xl"></div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
           </div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-card relative">
         <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for Performance</h2>
               <p className="text-xl text-secondary-text max-w-2xl mx-auto">Everything you need to manage your links at scale, without the clutter.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Lightning Fast", desc: "Instant redirects globally distributed. Your users will never experience latency." },
                { icon: BarChart3, title: "Deep Analytics", desc: "Track geolocations, devices, browsers, and exact timestamp of every click." },
                { icon: Shield, title: "Enterprise Security", desc: "Bank-grade encryption, rate limiting, and 99.99% uptime guarantees." },
                { icon: Smartphone, title: "QR Generation", desc: "Instantly generate and download dynamic QR codes for any of your shortened links." },
                { icon: Globe, title: "Custom Aliases", desc: "Use memorable, branded links instead of random characters to increase CTR." },
                { icon: LinkIcon, title: "Link Expiration", desc: "Set automatic expiration dates for limited-time promotions or sensitive links." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={cardVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="glass-panel p-8 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
                     <feature.icon className="w-32 h-32" />
                  </div>
                  <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="text-primary h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-secondary-text text-lg leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 relative overflow-hidden">
         <div className="absolute inset-0 bg-primary/5"></div>
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="text-5xl md:text-6xl font-black mb-8"
            >
               Ready to upgrade your links?
            </motion.h2>
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
            >
               <Link to="/register" className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-background bg-text rounded-2xl hover:scale-105 active:scale-95 transition-transform">
                  Create Your Free Account
               </Link>
            </motion.div>
         </div>
      </section>
    </div>
  );
};

export default Home;
