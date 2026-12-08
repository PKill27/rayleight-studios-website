import { useState } from 'react';

const ENDPOINT = 'https://formspree.io/f/xzdvvnoa';

export default function ContactForm() {
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      // What the visitor typed stays in the fields so they can try again.
      setStatus('error');
    }
  };

  const sending = status === 'sending';

  return (
    // action and method stay as the fallback if the script never loads.
    <form className="contact-form" action={ENDPOINT} method="POST" onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            className="form-control"
            autoComplete="name"
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            className="form-control"
            autoComplete="email"
            required
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            className="form-control"
            required
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            className="form-control"
            rows="5"
            required
          />
        </div>
        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}
          </button>
          <p className={`contact-status contact-status-${status}`} role="status">
            {status === 'sent' && 'Message sent. Thanks for getting in touch.'}
            {status === 'error' && (
              <>
                That didn't send. Please try again, or email{' '}
                <a href="mailto:Contact@RayleighStudios.com">Contact@RayleighStudios.com</a>.
              </>
            )}
          </p>
        </div>
      </div>
    </form>
  );
}
