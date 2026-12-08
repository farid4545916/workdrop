import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import workerPlaceholder from '../../assets/react.svg'

const data = [
  { name: 'Alice', quote: 'Amazing platform! I earn coins every day.', img: workerPlaceholder },
  { name: 'Bob', quote: 'Hiring workers has never been this easy.', img: workerPlaceholder },
  { name: 'Charlie', quote: 'Great community and support.', img: workerPlaceholder },
]

const Testimonials = () => (
  <section className="bg-base-200 py-16" >
    <h2 className="text-3xl font-bold text-center mb-10">What Users Say</h2>
    <Carousel
      autoPlay
      infiniteLoop
      showStatus={false}
      showThumbs={false}
      showArrows={false}
      interval={4000}
      className="max-w-3xl mx-auto"
    >
      {data.map((t, i) => (
        <div key={i} className="flex flex-col items-center text-center p-8 gap-4">
          <img src={t.img} alt={t.name} className="w-20 h-20 rounded-full" />
          <p className="italic max-w-md">“{t.quote}”</p>
          <h4 className="font-semibold">{t.name}</h4>
          <div className="flex gap-1 ">
            {Array.from({ length: 5 }).map((_, j) => (
              <FontAwesomeIcon key={j} icon={faStar} />
            ))}
          </div>
        </div>
      ))}
    </Carousel>
  </section>
)

export default Testimonials 