export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center border border-white/10">
              <span className="text-white font-black text-xl italic tracking-tighter bg-gradient-brand bg-clip-text text-transparent">
                GA
              </span>
            </div>
            <span className="text-xl font-display font-bold tracking-tight">growfee.ai</span>
          </div>
          <p className="text-white/40 text-sm">AI Digital Growth for Businesses</p>
        </div>

        <div className="flex items-center gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <p>© {new Date().getFullYear()} growfee.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
