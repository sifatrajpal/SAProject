export default function ContactSection() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 border border-slate-200">
      {/* Map */}
      <div className="h-[500px] lg:h-auto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d..."
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Form */}
      <div className="p-10 lg:p-12">
        <h3 className="text-4xl font-bold mb-8">Get In Touch</h3>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-400"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-400"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-400"
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="w-full border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-400 resize-none"
          />

          <button
            type="submit"
            className="bg-gray-900 text-white px-8 py-4 font-semibold flex items-center gap-2"
          >
            Send Message Us →
          </button>
        </form>
      </div>
    </div>
  );
}