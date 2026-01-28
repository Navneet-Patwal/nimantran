'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, MapPin, Heart, Leaf, Mountain, Coffee, Camera, ChevronDown, MountainSnow } from 'lucide-react';
import { CallToActionSection } from '@/components/Uui/CallToAction';
import { BlogSection } from '@/components/Uui/BlogSection';
import { useRouter } from 'next/navigation';
import DomeGallery  from '@/components/DomeGallery';




export default function AboutUs() {
  const router = useRouter();
const features = [
    {
      icon: <Heart className="h-8 w-8 text-white" />,
      title: 'Authentic Garhwali Hospitality',
      text: 'A homely atmosphere filled with warmth, respect, and genuine care from your hosts.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    },
    {
      icon: <Mountain className="h-8 w-8 text-white" />,
      title: 'Panoramic Himalayan Views',
      text: 'Wake up to snow-capped peaks, green meadows, and the gentle sounds of mountain life.',
      image: 'https://images.unsplash.com/photo-1726471172150-aafa28b34cba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    },
    {
      icon: <Leaf className="h-8 w-8 text-white" />,
      title: 'Eco-Conscious Living',
      text: 'We use solar power, locally sourced produce, and sustainable materials wherever possible.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1313',
    },
    {
      icon: <Coffee className="h-8 w-8 text-white" />,
      title: 'Farm-to-Table Meals',
      text: 'Enjoy traditional Garhwali cuisine prepared with organic vegetables from nearby farms.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    },
    {
      icon: <Users className="h-8 w-8 text-white" />,
      title: 'Cultural Immersion',
      text: 'Join us for folk tales, temple walks, or traditional cooking sessions with locals.',
      image: 'https://images.unsplash.com/photo-1662721682501-57138c511a70?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173',},
    {
      icon: <MapPin className="h-8 w-8 text-white" />,
      title: 'Perfect Location',
      text: 'A peaceful retreat near Kalpeshwar Temple — ideal for meditation, hiking, or nature stays.',
      image: '/assets/urgam-valley.webp',
    },
  ];

  return (
    <main className="bg-background overflow-x-hidden text-foreground">
      {/* HERO SECTION */}
      <section
        className="relative min-h-screen text-center  py-20 px-6 bg-cover bg-fixed"
        style={{
          backgroundImage:
            "url('/assets/nimantran-homestay-urgam.webp')",
        }}
      >
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y:0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Nimantran Homestay <br /> <span className="text-lime-400">Urgam Valley, Uttarakhand</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
            Experience the serenity of the Himalayas, authentic Garhwali culture, and eco-friendly living —
            all from the comfort of Nimantran Homestay.
          </p>
        </motion.div>

        <motion.button
          name="Urgam Valley Video"
          className="absolute ripple-glow bottom-1/2 translate-y-2/2 left-1/2 -translate-x-1/2 rounded-full bg-primary hover:bg-primary/90 h-14 w-14 relative shadow-2xl flex glow-animation shimmer items-center justify-center"
          animate={{
            y: [0, 80, 0], 
          }}
          transition={{
            duration: 3, // slow, smooth
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="h-6 w-6 text-white" />

          {/* Smooth pulsing ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{
              scale: [1, 1.6, 1],
              opacity: [0.9, 0, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </section>

      {/* OUR STORY */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl  text-header font-bold mb-6">Our Story & Philosophy</h2>
            <p className="text-header leading-relaxed mb-5">
              <strong>Nimantran Homestay</strong> was founded by a local Garhwali family who wished to open
              their doors — and hearts — to travelers seeking genuine Himalayan warmth. Set amidst apple
              orchards and pine forests, our home blends comfort with cultural authenticity.
            </p>
            <p className="text-header leading-relaxed mb-6">
              Located in the sacred <strong>Urgam Valley</strong>, just a short trek from
              <strong> Kalpeshwar Temple</strong>, Nimantran offers a chance to live close to nature, wake up to
              birdsong, and witness life as it unfolds in the mountains.
            </p>
            <Button 
            onClick={()=>{ router.push("/homestay-booking")}}
            className="bg-header text-white font-semibold rounded-full px-8 mt-4">
              Discover Our Rooms
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl"
          >
            <Image
              src="/assets/20.jpeg"
              alt="Arial view of Nimantran Homestay in Urgam Valley"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* WHY STAY WITH US */}
      <section className="py-24 md:lg:-mx-20 bg-muted/80">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-header font-bold mb-12">Why Stay at Nimantran?</h2>
          <div className="max-w-7xl mx-auto px-6 text-center mb-14">
        <p className="text-sm uppercase tracking-widest text-lime-600 font-semibold">Why Stay With Us</p>
        <h2 className="text-4xl md:text-5xl font-bold text-header mt-2">The Nimantran Experience</h2>
        <p className="text-header mt-3 max-w-2xl mx-auto">
          Blending comfort, sustainability, and culture — our homestay redefines your Urgam Valley experience.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 max-w-7xl mx-auto">
        {features.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="relative rounded-3xl overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 group">
              {/* Background image */}
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover brightness-75 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Overlay content */}
              <CardContent className="relative p-8 z-10 text-white text-center flex flex-col items-center justify-center min-h-[300px] bg-black/40">
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-sm text-gray-100 max-w-xs">{item.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
        </div>
      </section>

      {/* PHOTO GALLERY SECTION */}
      <section className="pt-24 pb-12 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
        <Users className="mx-auto mb-4 h-8 w-8 text-primary" />
        <h2 className="text-4xl text-header font-bold text-center mb-12">Our Happy Guests</h2>
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4"
          >
            {[
              '/assets/guests/raghav-juyal-at-nimantran.jpeg',
              '/assets/guests/raghav-juyal-in-urgam.jpeg',
              '/assets/guests/nimantran-guets.jpeg',
              '/assets/guests/nimantran-hometsay.jpeg',
              '/assets/guests/nimantran-owner.jpeg',
              '/assets/guests/raghav-juyal.jpeg',
              '/assets/guests/raghav-juyal-in-uttarakhand.jpeg',

            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl group">
                <Image
                  src={src}
                  alt={`Nimantran Homestay photo ${i + 1}`}
                  width={800}
                  height={600}
                  className="object-cover w-full h-auto-3/4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </motion.div>
          

          {/* <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4"
          >
            {[
              '/assets/nimantran-homestay-urgam.webp',
              '/assets/2.jpeg',
              '/assets/nimantran-night-view.jpeg',
              '/assets/urgam-valley.webp',
              '/assets/1.jpeg',
              '/assets/3.jpeg',
              '/assets/5.jpeg',
              '/assets/6.jpeg',
              '/assets/7.jpeg',
              '/assets/8.jpeg',
              '/assets/9.jpeg',
              '/assets/10.jpeg',
              '/assets/11.jpeg',
              '/assets/12.jpeg',
              '/assets/14.jpeg',
              '/assets/15.jpeg',
              '/assets/16.jpeg',
              '/assets/17.jpeg',
              '/assets/18.jpeg',
              '/assets/19.jpeg',
              '/assets/nimantran-homstay-night.jpeg',
            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl group">
                <Image
                  src={src}
                  alt={`Nimantran Homestay photo ${i + 1}`}
                  width={800}
                  height={600}
                  className="object-cover w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </motion.div> */}
        </div>
      </section>


      <section className="py-24 px-6 bg-muted mx-auto">
         <div className="max-w-7xl mx-auto px-6">
        <MountainSnow className="mx-auto mb-4 h-8 w-8 text-primary" />
        <h2 className="text-4xl text-header font-bold text-center mb-12">Banga Pani Trek</h2>
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4"
          >
            {[
              '/assets/banga-pani-trek/banga-pani-trek-1.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-2.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-3.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-4.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-5.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-6.jpeg',
              '/assets/banga-pani-trek/banga-pani-trek-7.jpeg',


            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl group">
                <Image
                  src={src}
                  alt={`Nimantran Homestay photo ${i + 1}`}
                  width={800}
                  height={600}
                  className="object-cover w-full h-auto-3/4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </motion.div>
          </div>
        </section>


      <section className='pt-24 pb-12 bg-muted/20'>
       <div className="text-center ">
            <Camera className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h2 className="text-4xl text-header font-bold mb-3">Our Gallery</h2>
            <p className="text-header/90 max-w-2xl mx-auto mb-2">
              A glimpse of life at Nimantran Homestay — our guests, the views, and the warmth of Urgam Valley.
            </p>
          </div>
       <div className="bg-muted/80" style={{ width: '100vw', height: '100vh' }}>
      <DomeGallery
        fit={1}
        minRadius={1200}
        segments={28}
        maxVerticalRotationDeg={12}
        grayscale={false}
      />
    </div>
    </section>

      {/* CTA */}
      <CallToActionSection/>
      <BlogSection />
    </main>
  );
}
