import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Get in Touch
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a question or ready to order a custom bouquet? We'd love to hear from you. Reach out and let's create something beautiful together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h2 className="text-3xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--blush-pink)] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      1320 Av. Maguire<br />
                      Québec City, QC G1T 1Z3<br />
                      Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--blush-pink)] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1">Phone</h3>
                    <p className="text-muted-foreground">
                      (418) 555-ROSE<br />
                      (418) 555-7673
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--blush-pink)] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1">Email</h3>
                    <p className="text-muted-foreground">
                      hello@lafleurdoree.ca<br />
                      orders@lafleurdoree.ca
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--blush-pink)] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1">Business Hours</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                      <p>Saturday: 10:00 AM - 6:00 PM</p>
                      <p>Sunday: 11:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--soft-beige)] p-8 rounded-3xl">
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Delivery Information
              </h3>
              <p className="text-muted-foreground mb-4">
                We offer same-day delivery throughout Quebec City and surrounding areas. Orders placed before 2:00 PM can be delivered the same day (Monday-Saturday).
              </p>
              <p className="text-muted-foreground">
                Pickup is also available at our Maguire Avenue location during business hours.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-3xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Send Us a Message
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2">First Name</label>
                  <input
                    type="text"
                    placeholder="Sophie"
                    className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block mb-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Laurent"
                    className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2">Email</label>
                <input
                  type="email"
                  placeholder="sophie@example.com"
                  className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="(418) 555-0123"
                  className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2">Occasion</label>
                <select className="w-full px-6 py-4 rounded-full border-2 border-border focus:border-primary outline-none transition-colors appearance-none bg-white">
                  <option>Wedding</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Sympathy</option>
                  <option>Custom Design</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Message</label>
                <textarea
                  rows={6}
                  placeholder="Tell us about your vision..."
                  className="w-full px-6 py-4 rounded-3xl border-2 border-border focus:border-primary outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-full hover:bg-primary/90 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-lg h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2730.844!2d-71.2362!3d46.7770!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cb895e3f0f0f0f0%3A0x0!2s1320%20Av.%20Maguire%2C%20Qu%C3%A9bec%20City!5e0!3m2!1sen!2sca!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="La Fleur Adorée Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
