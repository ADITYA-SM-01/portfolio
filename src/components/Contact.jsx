import { useState } from "react";
import emailjs from "@emailjs/browser";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} />
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending message...");

    try {
      // Get current timestamp
      const currentTime = new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      // Send email using EmailJS with environment variables
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          name: formData.name,
          from_email: formData.email,
          message: formData.message,
          time: currentTime,
          to_email: import.meta.env.VITE_TO_EMAIL,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus("");
      }, 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again or email me directly.");

      // Clear error message after 5 seconds
      setTimeout(() => {
        setStatus("");
      }, 5000);
    }
  };

  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-1.webp"
            clipClass="contact-clip-path-1"
          />
          <ImageClipBox
            src="/img/contact-2.webp"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/swordman-partial.webp"
            clipClass="absolute md:scale-125"
          />
          <ImageClipBox
            src="/img/swordman.webp"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase">
            Let's Connect
          </p>

          <AnimatedTitle
            title="build<b>i</b>ng the <br /> future of <br /> int<b>e</b>lligent systems."
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-10 w-full max-w-2xl space-y-6 px-4"
          >
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-violet-300/30 bg-black/50 px-6 py-4 font-general text-sm text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300/50 select-text"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-violet-300/30 bg-black/50 px-6 py-4 font-general text-sm text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300/50 select-text"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full rounded-lg border border-violet-300/30 bg-black/50 px-6 py-4 font-general text-sm text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300/50 resize-none select-text"
              />
            </div>

            {status && (
              <p className="text-center font-general text-sm text-violet-300">
                {status}
              </p>
            )}

            <div className="flex justify-center">
              <button
                type="submit"
                className="group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-300 px-7 py-3 text-black transition-all duration-300 hover:bg-violet-400"
              >
                <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
                  <div className="translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
                    Send Message
                  </div>
                  <div className="absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                    Send Message
                  </div>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
