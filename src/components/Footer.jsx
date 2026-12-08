import React from 'react'
import logoImg from '../assets/micro-task-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub, faFacebook } from '@fortawesome/free-brands-svg-icons'

const socials = [
  { icon: faLinkedin, url: 'https://linkedin.com/in/your-profile', label: 'LinkedIn' },
  { icon: faGithub, url: 'https://github.com/your-profile', label: 'GitHub' },
  { icon: faFacebook, url: 'https://facebook.com/your-profile', label: 'Facebook' },
]

const columns = [
  {
    heading: 'Product',
    items: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  },
  {
    heading: 'Resources',
    items: ['Documentation', 'Tutorials', 'Blog', 'Support'],
  },
  {
    heading: 'Company',
    items: ['About', 'Careers', 'Contact', 'Partners'],
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full bg-base-200 text-sm mt-12" data-theme="light">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logoImg} alt="logo" className="h-8 w-auto" />
          </div>
          <p className="text-gray-500 leading-relaxed">
            Microtask empowers individuals and teams to turn spare minutes into income by completing quick, meaningful tasks.
          </p>
          <div className="flex gap-4 mt-4 text-xl">
            {socials.map(({ icon, url, label }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-primary transition-colors">
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>
        </div>
        {columns.map(col => (
          <div key={col.heading} className="space-y-2">
            <h4 className="font-semibold mb-3">{col.heading}</h4>
            <ul className="space-y-2 text-gray-600">
              {col.items.map(item => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-300 py-4 text-center text-gray-500">
        © {year} Microtask. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer 

export const DashboardFooter = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="w-full bg-base-200 text-xs py-3 border-t border-gray-200 text-center text-gray-500" data-theme="light">
      © {year} Microtask Dashboard
    </footer>
  )
} 