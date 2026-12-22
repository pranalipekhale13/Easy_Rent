import { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contact.css";

const STORAGE_KEY = "easyRentContactSubmissions";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    try {
      const savedSubmissions = localStorage.getItem(STORAGE_KEY);
      const submissions = savedSubmissions ? JSON.parse(savedSubmissions) : [];

      if (!Array.isArray(submissions)) {
        throw new Error("Saved contact submissions are not in the expected format.");
      }

      submissions.push({
        ...form,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
      setForm(initialForm);
      toast.success("Thanks for reaching out. Your message has been saved.");
    } catch (error) {
      console.error("Unable to save contact submission:", error);
      toast.error("We couldn't save your message. Please try again.");
    }
  }

  return (
    <div className="contact-page">
      <Navbar />
      <main className="contact-main">
        <section className="contact-intro">
          <div className="contact-intro-copy">
            <p className="contact-eyebrow">
              <span className="contact-eyebrow-dot" />
              HERE TO HELP YOU FEEL AT HOME
            </p>
            <h1>
              Let&apos;s find the
              <br />
              <span>right place</span> together.
            </h1>
            <p className="contact-lead">
              Questions about a property, your search, or getting started? Send us a
              note and our team will be happy to help.
            </p>
          </div>
          <div className="contact-note">
            <div className="contact-note-icon">
              <MessageCircle size={21} />
            </div>
            <div>
              <strong>We&apos;re all ears</strong>
              <p>Tell us what you need and we&apos;ll point you in the right direction.</p>
            </div>
            <ArrowUpRight className="contact-note-arrow" size={20} />
          </div>
          <div className="contact-info">
            <div className="contact-info-icon">
              <Mail size={20} />
            </div>
            <div>
              <span className="contact-info-label">Drop us an email</span>
              <a href="mailto:hello@easyrent.com">hello@easyrent.com</a>
            </div>
          </div>
          <div className="contact-info">
            <div className="contact-info-icon">
              <Clock3 size={20} />
            </div>
            <div>
              <span className="contact-info-label">Our promise</span>
              <p>Every message gets a thoughtful reply.</p>
            </div>
          </div>
        </section>

        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="contact-form-heading">
            <div>
              <p className="contact-form-kicker">GET IN TOUCH</p>
              <h2 id="contact-form-title">Send us a message</h2>
              <p>Fill in the details below and we&apos;ll be in touch.</p>
            </div>
            <div className="contact-form-mark" aria-hidden="true">
              <MessageCircle size={23} />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label className="contact-field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Alex Morgan"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="contact-field">
                <span>Email address</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div className="contact-form-row">
              <label className="contact-field">
                <span>Phone number <em>(optional)</em></span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </label>
              <label className="contact-field">
                <span>What can we help with?</span>
                <select name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option value="finding-a-home">Finding a home</option>
                  <option value="listing-a-property">Listing a property</option>
                  <option value="account-support">Account support</option>
                  <option value="something-else">Something else</option>
                </select>
              </label>
            </div>
            <label className="contact-field">
              <span>Your message</span>
              <textarea
                name="message"
                placeholder="Tell us a little about what you need..."
                value={form.message}
                onChange={handleChange}
                rows="5"
                required
              />
            </label>
            <div className="contact-form-bottom">
              <p className="contact-privacy">
                <ShieldCheck size={16} />
                Your details stay private on this device.
              </p>
              <button className="contact-submit" type="submit">
                Send message <ArrowUpRight size={18} />
              </button>
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
