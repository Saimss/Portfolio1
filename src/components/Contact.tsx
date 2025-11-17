import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="gradient-bg py-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-bold mb-8 text-center gradient-text">Get in Touch</h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-slate-300 text-center mb-12">
            Interested in working together? I'd love to hear from you. Send me a message
            and I'll respond as soon as possible.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group flex flex-col items-center text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 card-hover">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Mail size={24} />
              </div>
              <h3 className="font-semibold text-white mb-2">Email</h3>
              <a
                href="mailto:your.email@example.com"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                your.email@example.com
              </a>
            </div>
            <div className="group flex flex-col items-center text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 card-hover">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Phone size={24} />
              </div>
              <h3 className="font-semibold text-white mb-2">Phone</h3>
              <a
                href="tel:+1234567890"
                className="text-purple-400 hover:text-purple-300 transition-colors"
              >
                +1 (234) 567-890
              </a>
            </div>
            <div className="group flex flex-col items-center text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 card-hover">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <MapPin size={24} />
              </div>
              <h3 className="font-semibold text-white mb-2">Location</h3>
              <p className="text-slate-300">San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
