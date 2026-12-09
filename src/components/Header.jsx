import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  const linkBase =
    "flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition lg:flex-none lg:py-3";
  const linkActive = "bg-blue-50 text-blue-600";
  const linkIdle = "text-slate-400 hover:bg-slate-100 hover:text-slate-700";

  return (
    <header className='fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:border-r lg:border-t-0'>
      <div className='flex h-full items-center px-2 lg:flex-col lg:items-stretch lg:px-3 lg:py-5'>
        <NavLink to="/map" className='mb-8 hidden flex-col items-center gap-1 lg:flex'>
          <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm'>
            <svg viewBox="0 0 24 24" className='h-5 w-5' fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M3 8h10a3 3 0 1 0-3-3" />
              <path d="M3 12h15a3 3 0 1 1-3 3" />
              <path d="M3 16h7a2 2 0 1 1-2 2" />
            </svg>
          </div>
          <div className='text-xs font-bold tracking-tight'>Dust Spot</div>
        </NavLink>
        <nav className='flex w-full gap-1 lg:flex-col lg:gap-2'>
          <NavLink
            to="/map"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkIdle}`
            }
          >
            <span className='text-xl leading-none'>🗺️</span>
            Map
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkIdle}`
            }
          >
            <span className='text-xl leading-none'>❤️</span>
            Favorites
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkIdle}`
            }
          >
            <span className='text-xl leading-none'>ℹ️</span>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
