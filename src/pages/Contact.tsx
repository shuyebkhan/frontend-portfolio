import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center">
        Contact Me
      </h1>

      <p className="text-zinc-400 text-center mt-5">
        Let's connect and build something amazing.
      </p>

      <div className="mt-12">
        <ContactForm />
      </div>
    </section>
  )
}