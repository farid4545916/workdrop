import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBriefcase, faListCheck, faUserGroup } from '@fortawesome/free-solid-svg-icons'

const stats = [
    { icon: faBriefcase, value: '1,336+', label: 'Total Tasks' },
    { icon: faListCheck, value: '1,012+', label: 'Completed Tasks' },
    { icon: faUserGroup, value: '58K+', label: 'Registered Workers' },
]

const StatsCards = () => (
    <section className="py-20 bg-base-100">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3 px-4">
            {stats.map((s) => (
                <div key={s.label} className="card bg-base-200 shadow-md hover:shadow-lg transition-transform hover:-translate-y-1 relative rounded-lg flex flex-col items-center text-center p-10">
                    <span className="absolute top-0 left-0 w-14 h-14 rounded-br-full bg-amber-500" />
                    <FontAwesomeIcon icon={s.icon} className="text-4xl text-amber-500 mb-6" />
                    <h3 className="text-3xl font-bold mb-2">{s.value}</h3>
                    <p className="uppercase tracking-wide text-sm text-gray-500 font-semibold">{s.label}</p>
                </div>
            ))}
        </div>
    </section>
)

export default StatsCards 