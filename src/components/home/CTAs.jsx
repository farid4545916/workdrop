import React, { useContext } from 'react'
import { Link } from 'react-router'
import AuthContext from '../../context/AuthContext'

const CTAs = () => {
    const { user } = useContext(AuthContext)
    
    return (
        <>
            <section data-theme="valentine" className="py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start earning?</h2>
                <p className="mb-6">Join thousands of users who complete micro-tasks every day.</p>
                <Link 
                    to={user ? "/dashboard/task-list" : "/auth/register"} 
                    className="btn bg-pink-500 hover:bg-pink-600 text-white border-transparent"
                >
                    Get Started
                </Link>
            </section>

            <section className="py-16 max-w-6xl mx-auto text-center px-4" data-theme="light">
                <h2 className="text-3xl font-bold mb-4">Need talent for your next project?</h2>
                <p className="mb-6 max-w-2xl mx-auto">Post your micro-task and reach a global network of skilled workers in minutes.</p>
                <Link 
                    to={user ? "/dashboard/add-task" : "/auth/login"} 
                    className="btn btn-outline"
                >
                    Post a Task
                </Link>
            </section>
        </>
    )
}

export default CTAs 