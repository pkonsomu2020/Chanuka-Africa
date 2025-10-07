import { motion as Motion } from 'framer-motion';
import { MapPin, Clock, Globe, Navigation, Car, Bus, Train } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LocationMap() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-primary/5 to-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            Find Our <span className="text-primary">Location</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            Visit us at our headquarters in Nairobi. We're conveniently located and easily accessible 
            by various means of transportation.
          </p>
        </Motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Map Placeholder */}
          <Motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-heading text-on-surface mb-2">Interactive Map</h3>
                <p className="text-on-surface/70 mb-6">Nairobi, Kenya</p>
                <button className="bg-primary text-surface px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-300">
                  Open in Google Maps
                </button>
              </div>
            </div>
          </Motion.div>

          {/* Location Details */}
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            
            {/* Address */}
            <Motion.div variants={fadeInUp}>
              <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-primary to-primary/80">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-on-surface mb-2">Our Address</h3>
                    <p className="text-on-surface/80 leading-relaxed">
                      Chanuka Association Headquarters<br />
                      Nairobi, Kenya<br />
                      East Africa
                    </p>
                  </div>
                </div>
              </div>
            </Motion.div>

            {/* Office Hours */}
            <Motion.div variants={fadeInUp}>
              <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-on-surface mb-2">Office Hours</h3>
                    <div className="space-y-1 text-on-surface/80">
                      <p><strong>Monday - Friday:</strong> 8:00 AM - 6:00 PM</p>
                      <p><strong>Saturday:</strong> 9:00 AM - 2:00 PM</p>
                      <p><strong>Sunday:</strong> Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>

            {/* Transportation Options */}
            <Motion.div variants={fadeInUp}>
              <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600">
                    <Navigation className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-on-surface mb-4">Getting Here</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Car className="w-5 h-5 text-primary" />
                        <span className="text-on-surface/80">Private Vehicle - Parking Available</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Bus className="w-5 h-5 text-primary" />
                        <span className="text-on-surface/80">Public Bus - Multiple Routes</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Train className="w-5 h-5 text-primary" />
                        <span className="text-on-surface/80">Commuter Rail - Nearby Station</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>

            {/* Contact for Directions */}
            <Motion.div variants={fadeInUp}>
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6">
                <div className="flex items-center space-x-4">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-on-surface mb-2">Need Directions?</h3>
                    <p className="text-on-surface/80 mb-4">
                      Call us for detailed directions or to arrange a visit.
                    </p>
                    <button className="bg-primary text-surface px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-300">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        </div>

        {/* Additional Info */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 rounded-3xl p-12">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
              Can't Visit in Person?
            </h3>
            <p className="text-p-responsive text-on-surface/70 mb-8 max-w-3xl mx-auto">
              No problem! We offer virtual meetings, online consultations, and digital program access. 
              Distance shouldn't stop you from being part of our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary-gradient px-8 py-4 rounded-xl font-heading font-semibold text-surface hover:scale-105 transition-all duration-300">
                Schedule Virtual Meeting
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-heading font-semibold rounded-xl hover:bg-primary hover:text-surface transition-all duration-300">
                Online Programs
              </button>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
