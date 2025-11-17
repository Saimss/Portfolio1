export default function Footer() {
  return (
    <footer className="gradient-bg border-t border-slate-700/50 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-slate-400 hover:text-slate-300 transition-colors">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Crafted with care for an exceptional experience
          </p>
        </div>
      </div>
    </footer>
  );
}
