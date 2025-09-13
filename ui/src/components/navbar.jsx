import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHome,
  faCalendarDays,
  faUsers,
  faChartColumn,
  faPlus,
  faCoins
} from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Navigation links data
  const navLinks = [
    {
      id: 1,
      name: 'My Cricket',
      path: '/my-cricket',
      icon: faCalendarDays
    },
    {
      id: 2,
      name: 'My Matches',
      path: '/my-matches',
      icon: faCalendarDays
    },
    {
      id: 3,
      name: 'My Tournaments',
      path: '/my-tournaments',
      icon: faUsers
    },
    {
      id: 4,
      name: 'My Teams',
      path: '/my-teams',
      icon: faChartColumn
    }
  ]

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-emerald-800 shadow-lg' : 'bg-emerald-700'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo and brand name */}
          <div className='flex-shrink-0 flex items-center'>
            <div className='flex items-center'>
              <div className='bg-amber-400 rounded-full p-1.5 mr-2 shadow-md'>
                <FontAwesomeIcon
                  icon={faCoins}
                  className='h-5 w-5 text-amber-900'
                />
              </div>
              <Link to={'/'}>
                <span className='text-white text-xl font-bold tracking-wide'>
                  Cricket Innings Pro
                </span>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-4'>
              {navLinks.map(link => (
                <Link
                  key={link.id}
                  to={link.path}
                  className='text-amber-50 hover:bg-emerald-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150'
                >
                  <span className='flex items-center'>
                    <FontAwesomeIcon
                      icon={link.icon}
                      className='w-4 h-4 mr-1'
                    />
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden flex items-center'>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='inline-flex items-center justify-center p-2 rounded-md text-amber-50 hover:bg-emerald-600 focus:outline-none transition duration-150'
              aria-expanded='false'
            >
              <span className='sr-only'>Open main menu</span>
              {!isOpen ? (
                <svg
                  className='block h-6 w-6'
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  aria-hidden='true'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M4 6h16M4 12h16M4 18h16'
                  />
                </svg>
              ) : (
                <svg
                  className='block h-6 w-6'
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  aria-hidden='true'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-emerald-700 shadow-lg'>
          {navLinks.map(link => (
            <Link
              key={link.id}
              to={link.path}
              className='text-amber-50 hover:bg-emerald-600 block px-3 py-2 rounded-md text-base font-medium transition duration-150'
              onClick={() => setIsOpen(false)}
            >
              <span className='flex items-center'>
                <FontAwesomeIcon icon={link.icon} className='w-5 h-5 mr-2' />
                {link.name}
              </span>
            </Link>
          ))}
          <button className='w-full bg-amber-500 hover:bg-amber-600 text-amber-900 px-3 py-2 rounded-md text-base font-medium transition duration-150 mt-2 shadow-md flex items-center justify-center'>
            <FontAwesomeIcon icon={faPlus} className='w-5 h-5 mr-2' />
            New Match
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
