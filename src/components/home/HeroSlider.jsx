import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import slider1 from '../../assets/slider-1.png'
import slider2 from '../../assets/slider-2.png'
import slider3 from '../../assets/slider-3.png'

const headlines = [
  'Earn Coins Doing Micro-Tasks',
  'Hire Talent in Minutes',
  'Gamified Task Marketplace',
]
const subheads = [
  'Complete simple tasks & get rewarded instantly.',
  'Find qualified workers ready to start now.',
  'Work, play, and earn—experience the new gig economy.',
]

const HeroSlider = () => (
  <section className="w-full overflow-hidden relative">
    <Carousel
      autoPlay
      infiniteLoop
      showStatus={false}
      showThumbs={false}
      showArrows={false}
      interval={3000}
      className="hero-carousel"
    >
      {[slider1, slider2, slider3].map((img, idx) => (
        <div key={idx} className="relative w-full h-[60vh] md:h-[75vh]">
          <img src={img} alt="slide" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-4">
            <div className="text-center text-white max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in">
                {headlines[idx]}
              </h1>
              <p className="text-lg md:text-2xl font-medium">{subheads[idx]}</p>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  </section>
)

export default HeroSlider 