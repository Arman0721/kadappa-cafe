import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Heart, Leaf } from 'lucide-react';

const About = () => {
  return (
    <>
      <div className="watermark-bg"></div>
      
      {/* Hero Section */}
      <section style={{ paddingTop: '150px', paddingBottom: '80px', textAlign: 'center', paddingLeft: '5%', paddingRight: '5%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-eyebrow" style={{ color: '#A0B3A6', letterSpacing: '0.2em', fontSize: '14px', marginBottom: '16px' }}>
            OUR JOURNEY
          </div>
          <h1 className="text-display" style={{ fontSize: 'clamp(50px, 10vw, 120px)', lineHeight: '1', color: 'var(--color-tiger-gold)', marginBottom: '30px' }}>
            THE ZORKO <span style={{ color: '#FFF' }}>STORY</span>
          </h1>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: '18px', color: '#A0B3A6', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
            ZORKO — Brand of Food Lovers, Firozabad. A 100% pure-vegetarian fast-food & cafe experience. We believe in serving more than just food; we serve memories.
          </p>
        </motion.div>
      </section>

      {/* Story Content Section */}
      <section style={{ padding: '80px 5%', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
          
          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-display" style={{ fontSize: 'clamp(32px, 4vw, 55px)', color: '#FFF', marginBottom: '24px', whiteSpace: 'nowrap', lineHeight: '1.1' }}>
              ROOTED IN <span style={{ color: 'var(--color-tiger-gold)' }}>TRADITION</span>
            </h2>
            <p style={{ fontFamily: "system-ui, sans-serif", color: '#E0E0E0', fontSize: '16px', lineHeight: '1.8', marginBottom: '20px' }}>
              ZORKO was born from a deep love for great taste. Located on Jalesar Road, Vibhav Nagar, Firozabad, our mission is to bring fresh, pocket-friendly pure-veg food to your table.
            </p>
            <p style={{ fontFamily: "system-ui, sans-serif", color: '#E0E0E0', fontSize: '16px', lineHeight: '1.8', marginBottom: '30px' }}>
              From crispy burgers and cheesy pizzas to momos, pasta, mojitos and cold coffee — every item is made fresh. We don't just cook; we craft experiences that linger on your palate.
            </p>
            
            <div style={{ display: 'flex', gap: '40px' }}>
              <div style={{ borderLeft: '2px solid var(--color-tiger-gold)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="text-display" style={{ fontSize: '40px', color: 'var(--color-tiger-gold)', lineHeight: '1', marginBottom: '4px' }}>15+</div>
                <div style={{ fontSize: '12px', color: '#A0B3A6', letterSpacing: '0.1em', fontWeight: '500' }}>SIGNATURE DISHES</div>
              </div>
              <div style={{ borderLeft: '2px solid var(--color-tiger-gold)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="text-display" style={{ fontSize: '40px', color: 'var(--color-tiger-gold)', lineHeight: '1', marginBottom: '4px' }}>100%</div>
                <div style={{ fontSize: '12px', color: '#A0B3A6', letterSpacing: '0.1em', fontWeight: '500' }}>FRESH INGREDIENTS</div>
              </div>
            </div>
          </motion.div>

          {/* Image Side (Glassmorphism Frame) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{ position: 'relative' }}
          >
            <div style={{ 
              backgroundColor: 'rgba(10, 41, 17, 0.4)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid rgba(255, 193, 7, 0.2)', 
              borderRadius: '24px', 
              padding: '20px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800" 
                alt="ZORKO Food" 
                style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px' }}
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: '100px 5%', backgroundColor: 'rgba(5, 20, 8, 0.5)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="text-display" style={{ fontSize: '48px', color: '#FFF' }}>OUR CORE <span style={{ color: 'var(--color-tiger-gold)' }}>VALUES</span></h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {[
              { icon: <Leaf size={36} strokeWidth={1.5} />, title: "FRESH INGREDIENTS", desc: "We source the finest, freshest ingredients daily to ensure every bite is packed with pure, unadulterated flavor." },
              { icon: <Heart size={36} strokeWidth={1.5} />, title: "MADE WITH LOVE", desc: "Our recipes are passed down through generations, cooked slowly, and served with the warmth of a loving home." },
              { icon: <Coffee size={36} strokeWidth={1.5} />, title: "AUTHENTIC TASTE", desc: "No compromises. 100% pure-veg kitchen, fresh ingredients and taste in every bite." }
            ].map((val, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ 
                  y: -15, 
                  borderColor: 'rgba(255, 193, 7, 0.4)',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
                }}
                style={{ 
                  backgroundColor: 'rgba(10, 41, 17, 0.6)', 
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '24px',
                  padding: '50px 30px',
                  textAlign: 'center',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <div style={{ 
                  backgroundColor: 'rgba(255, 193, 7, 0.08)', 
                  border: '1px solid rgba(255, 193, 7, 0.2)',
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  marginBottom: '24px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'var(--color-tiger-gold)',
                  boxShadow: '0 0 20px rgba(255, 193, 7, 0.1)'
                }}>
                  {val.icon}
                </div>
                <h3 className="text-display" style={{ fontSize: '26px', color: '#FFF', marginBottom: '16px', letterSpacing: '0.05em' }}>{val.title}</h3>
                <p style={{ fontFamily: "system-ui, sans-serif", color: '#A0B3A6', fontSize: '15px', lineHeight: '1.7' }}>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
