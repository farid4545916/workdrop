import React, { useContext } from 'react'
import { Outlet, NavLink, Link } from 'react-router'
import AuthContext from '../context/AuthContext'
import useUserRole from '../hooks/useUserRole'
import DataContext, { DataProvider } from '../context/DataProvider.jsx'
import logoImg from '../assets/micro-task-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from '@fortawesome/free-solid-svg-icons'
import { DashboardFooter } from '../components/Footer'
import { useState, useEffect, useRef } from 'react'
import useAxiosSecure from '../hooks/useAxiosSecure'

const DashboardContent = () => {
    const { user, logOut } = useContext(AuthContext)
    const { coins, notifications } = useContext(DataContext)
    const { role: fetchedRole, roleLoading } = useUserRole()
    const stored = localStorage.getItem('current_role') || 'buyer'
    const role = fetchedRole || stored
    const [showNotif, setShowNotif] = useState(false)
    const [showProfileMenu, setShowProfileMenu] = useState(false)
    const popupRef = useRef()
    const profileMenuRef = useRef()
    const axiosSecure = useAxiosSecure()

    useEffect(() => {
        const handler = (e) => {
            if (showNotif && popupRef.current && !popupRef.current.contains(e.target)) {
                setShowNotif(false)
            }
            if (showProfileMenu && profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
                setShowProfileMenu(false)
            }
        }
        document.addEventListener('click', handler)
        return () => document.removeEventListener('click', handler)
    }, [showNotif, showProfileMenu])

    if (roleLoading) {
        return <span className="loading loading-spinner loading-lg"></span>
    }

    const navItems = {
        Worker: [
            { to: '/dashboard/worker-home', label: 'Home' },
            { to: '/dashboard/task-list', label: 'Task List' },
            { to: '/dashboard/my-submissions', label: 'My Submissions' },
            { to: '/dashboard/withdrawals', label: 'Withdrawals' },
            { to: '/dashboard/approved-submissions', label: 'Approved Submission' }
        ],
        Buyer: [
            { to: '/dashboard', label: 'Home' },
            { to: '/dashboard/add-task', label: 'Add New Task' },
            { to: '/dashboard/my-tasks', label: 'My Tasks' },
            { to: '/dashboard/review', label: 'Task To Review' },
            { to: '/dashboard/purchase', label: 'Purchase Coin' },
            { to: '/dashboard/payments', label: 'Payment History' }
        ],
        Admin: [
            { to: '/dashboard', label: 'Home' },
            { to: '/dashboard/manage-users', label: 'Manage Users' },
            { to: '/dashboard/manage-tasks', label: 'Manage Tasks' },
            { to: '/dashboard/withdraw-requests', label: 'Withdraw Requests' }
        ]
    }

    const formattedRole = role.charAt(0).toUpperCase() + role.slice(1)
    const links = navItems[formattedRole] || navItems['Buyer']

    return (
        <div className="min-h-screen flex flex-col" data-theme="light">
            <header className="w-full flex items-center justify-between px-4 lg:px-8 py-3 bg-[#F8F5EF] shadow-sm border-b border-gray-200">
                <div className="flex items-center gap-3">
                    <Link to="/">
                        <img src={logoImg} alt="Microtask" className="h-8 w-auto" />
                    </Link>
                    <h2 className="font-bold text-lg">Dashboard</h2>
                </div>
                <div className="ml-auto flex items-center gap-4 text-sm">
                    <span className="font-medium">Coins: {coins}</span>
                    <button className="btn btn-ghost btn-circle relative" onClick={async e => { e.stopPropagation(); if (!showNotif) { await axiosSecure.patch(`/notifications/${user.email}/read`).catch(() => { }); notifications.forEach(n => n.seen = true); } setShowNotif(p => !p) }}>
                        <FontAwesomeIcon icon={faBell} />
                        {notifications.filter(n => !n.seen).length > 0 && (
                            <span className="badge badge-error badge-xs absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">{notifications.filter(n => !n.seen).length}</span>
                        )}
                    </button>
                    {showNotif && (
                        <div ref={popupRef} className="absolute right-4 top-14 bg-base-100 shadow-lg w-80 max-h-96 overflow-y-auto z-50 p-4">
                            <h3 className="font-bold mb-2">Notifications</h3>
                            {notifications.length === 0 && <p className="text-sm">No notifications</p>}
                            <ul className="space-y-2">
                                {notifications.map(n => (
                                    <li key={n._id} className="text-sm border-b pb-1">{n.message}<br /><span className="text-xs text-gray-500">{new Date(n.time).toLocaleString()}</span></li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="relative">
                        <button
                            className="avatar placeholder online btn btn-ghost btn-circle p-0"
                            onClick={(e) => { e.stopPropagation(); setShowProfileMenu(p => !p) }}
                        >
                            <div className="w-8 rounded-full">
                                <img src={user?.photoURL || logoImg} alt="avatar" />
                            </div>
                        </button>
                        {showProfileMenu && (
                            <div ref={profileMenuRef} className="absolute right-0 top-12 bg-base-100 shadow-lg rounded-lg w-48 z-50 py-2">
                                <div className="px-4 py-2 border-b">
                                    <p className="font-medium text-sm">{user?.displayName || 'User'}</p>
                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                </div>
                                <ul className="py-1">
                                    <li>
                                        <Link
                                            to="/"
                                            className="block px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                                            onClick={() => setShowProfileMenu(false)}
                                        >
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <button
                                            onClick={() => {
                                                setShowProfileMenu(false)
                                                logOut()
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors text-red-600"
                                        >
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <aside className="w-60 bg-base-200 p-4 overflow-y-auto hidden md:block">
                    <h3 className="mb-4 font-semibold uppercase text-xs text-gray-500">Navigation</h3>
                    <ul className="menu p-0">
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink to={to} className={({ isActive }) => isActive ? 'active font-semibold' : ''}>{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </aside>

                <main className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </main>
            </div>
            <DashboardFooter />
        </div>
    )
}

const DashboardLayout = () => (
    <DataProvider>
        <DashboardContent />
    </DataProvider>
)

export default DashboardLayout 