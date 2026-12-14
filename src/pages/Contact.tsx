/* The close of the page, centred: one line, then the two ways in. Every
   address is listed in the footer right under it. */
const Contact = () => (
  <section id="contact" className="page-section">
    <div className="reveal mx-auto flex max-w-[40rem] flex-col items-center px-5 text-center sm:px-8">
      <h2 className="section-title">Get in touch</h2>
      <p className="mt-5 text-lg leading-[1.5] text-[hsl(var(--line-dim))]">
        Looking for software engineering work at startups and in fintech. Email is the fastest way to reach me.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="mailto:m2ji@uwaterloo.ca" className="slash-btn slash-btn-primary">
          Email me
        </a>
        <a
          href="https://linkedin.com/in/michael-jw-ji"
          target="_blank"
          rel="noopener noreferrer"
          className="slash-btn"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
