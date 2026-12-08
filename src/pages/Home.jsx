import React from 'react'
import HeroSlider from '../components/home/HeroSlider'
import BestWorkers from '../components/home/BestWorkers'
import ValueProps from '../components/home/ValueProps'
import CTAs from '../components/home/CTAs'
import Testimonials from '../components/home/Testimonials'
import StatsCards from '../components/home/StatsCards'

const Home = () => (
  <>
    <HeroSlider />
    <BestWorkers />
    <ValueProps />
    <StatsCards />
    <Testimonials />
    <CTAs />
  </>
)

export default Home 