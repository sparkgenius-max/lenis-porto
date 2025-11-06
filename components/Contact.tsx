import React, { useState } from 'react';
import { ArrowRightIcon, ArrowUpIcon } from './icons';
import { useLenis } from './LenisScrollProvider';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const lenis = useLenis();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    }, 1000);
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    }
  };

  return (
    <section id="contact" className="bg-neutral-50 py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-neutral-500 mb-8 tracking-wide">
            <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3"></span>
            Get in Touch
          </h2>
          <h3 className="text-6xl font-bold mb-6">Let's work together</h3>
          <p className="text-lg text-neutral-600 mb-12 leading-relaxed max-w-2xl">
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out and I'll get back to you as soon as possible.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-neutral-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-neutral-700 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
                
                {submitSuccess && (
                  <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg">
                    Thank you for your message! I'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-semibold mb-4">Contact Information</h4>
                <ul className="space-y-3 text-neutral-600">
                  <li>Email: hello@velora.com</li>
                  <li>Phone: +1 (555) 123-4567</li>
                  <li>Location: New York, NY</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Dribbble</a>
                  <a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Instagram</a>
                  <a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">LinkedIn</a>
                </div>
              </div>
              
              <div className="pt-8">
                <button 
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-800 transition-colors group"
                >
                  <span>Back to top</span>
                  <ArrowUpIcon className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;