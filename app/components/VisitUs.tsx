'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function VisitUs() {
  const handleCall = () => {
    window.open('tel:08167102465');
  };

  return (
    <section className="py-12 lg:py-20 bg-cream relative overflow-hidden">
      {/* Pink Bear decorations */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -left-4 top-20 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={80}
          height={80}
          className="w-20 h-20 object-contain opacity-30"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute -right-4 bottom-20 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={100}
          height={100}
          className="w-24 h-24 object-contain opacity-25"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="inline-block mb-4"
          >
            <Image 
              src="/pink-logo.png" 
              alt="Pink Bear Café" 
              width={100}
              height={100}
              className="w-20 lg:w-24 h-20 lg:h-24 object-contain mx-auto"
            />
          </motion.div>
          <h2 className="text-3xl lg:text-5xl font-bold text-pink-dark mb-3 lg:mb-4">
            Visit Us
          </h2>
          <p className="text-base lg:text-lg text-gray-600">
            We&apos;d love to see you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl h-[250px] lg:h-[400px] bg-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d393.7494507432132!2d7.450784171387654!3d9.076884231280996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e956287d22e29%3A0x744f1a73b0012f85!2s141%20Adetokunbo%20Ademola%20Crescent%2C%20Wuse%2C%20Abuja!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 lg:space-y-8"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-5 lg:p-8 shadow-lg">
              <div className="flex items-start gap-3 lg:gap-4">
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-pink rounded-full flex items-center justify-center flex-shrink-0">
                  <LocationIcon className="w-5 lg:w-6 h-5 lg:h-6 text-pink-dark" />
                </div>
                <div>
                  <h3 className="text-base lg:text-xl font-bold text-pink-dark mb-1 lg:mb-2">
                    Address
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">
                    No. 141 Adetokunbo Ademola Crescent<br />
                    Wuse 2, Abuja
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-5 lg:p-8 shadow-lg">
              <div className="flex items-start gap-3 lg:gap-4">
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-pink rounded-full flex items-center justify-center flex-shrink-0">
                  <ClockIcon className="w-5 lg:w-6 h-5 lg:h-6 text-pink-dark" />
                </div>
                <div>
                  <h3 className="text-base lg:text-xl font-bold text-pink-dark mb-1 lg:mb-2">
                    Opening Hours
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">
                    Monday – Sunday<br />
                    8:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-5 lg:p-8 shadow-lg">
              <div className="flex items-start gap-3 lg:gap-4">
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-pink rounded-full flex items-center justify-center flex-shrink-0">
                  <PhoneIcon className="w-5 lg:w-6 h-5 lg:h-6 text-pink-dark" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-pink-dark mb-2">
                    Contact
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Call or WhatsApp us:
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCall}
                    className="bg-green text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    08167102465
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
