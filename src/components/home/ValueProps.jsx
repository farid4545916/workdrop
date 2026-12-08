import React from 'react'

const ValueProps = () => (
  <section className="max-w-6xl mx-auto py-16 px-4" data-theme="light">
    <h2 className="text-3xl font-bold mb-6 text-center">Why Choose MicroTask?</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {['Instant Payouts', 'Global Talent Pool', 'Gamified Experience'].map((f) => (
        <div key={f} className="p-6 bg-base-200 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">{f}</h3>
          <p>Experience {f.toLowerCase()} with our innovative platform.</p>
        </div>
      ))}
    </div>
  </section>
)

export default ValueProps 