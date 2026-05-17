export default function ContactForm() {
  return (
    <form className="space-y-5 max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
      />

      <input
        type="email"
        placeholder="Your Email"
        className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
      />

      <textarea
        rows={6}
        placeholder="Message"
        className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
      />

      <button className="bg-blue-500 hover:bg-blue-600 duration-300 px-6 py-3 rounded-xl w-full">
        Send Message
      </button>
    </form>
  )
}