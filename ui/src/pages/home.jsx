import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const [activeFeature, setActiveFeature] = useState(0)
  const [stats, setStats] = useState({
    matches: 0,
    players: 0,
    communities: 0
  })

  useEffect(() => {
    // Animated stats counter
    const interval = setInterval(() => {
      setStats(prev => ({
        matches: prev.matches < 1250 ? prev.matches + 25 : prev.matches,
        players: prev.players < 4800 ? prev.players + 48 : prev.players,
        communities:
          prev.communities < 120 ? prev.communities + 2 : prev.communities
      }))
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      title: 'Live Match Tracking',
      description:
        'Score matches in real-time with our intuitive interface. Perfect for local clubs and community games.',
      icon: (
        <svg
          className='w-12 h-12 text-emerald-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      )
    },
    {
      title: 'Player Statistics',
      description:
        'Track player performance over time with detailed batting, bowling, and fielding statistics.',
      icon: (
        <svg
          className='w-12 h-12 text-emerald-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          />
        </svg>
      )
    },
    {
      title: 'Community Powered',
      description:
        'Contribute to your local cricket community by recording matches and building a shared database.',
      icon: (
        <svg
          className='w-12 h-12 text-emerald-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
          />
        </svg>
      )
    }
  ]

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Captain, Hawks CC',
      content:
        'This app has transformed how our local league tracks matches. So easy to use even for our non-tech savvy players!',
      avatar: 'RK'
    },
    {
      name: 'Michael Taylor',
      role: 'Cricket Coach',
      content:
        'The statistics feature helps me identify areas for improvement for each player. Essential tool for local coaches.',
      avatar: 'MT'
    },
    {
      name: 'Sarah Jenkins',
      role: 'League Organizer',
      content:
        'Finally, a free tool that helps our community maintain cricket records properly. The interface is intuitive and powerful.',
      avatar: 'SJ'
    }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-b from-gray-50 to-gray-100'>
      {/* Hero Section */}
      <section className='pt-16 pb-12 px-4 md:pt-24 md:pb-16'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-col md:flex-row items-center'>
            <div className='md:w-1/2 mb-10 md:mb-0'>
              <h1 className='text-4xl md:text-5xl font-bold text-gray-900 leading-tight animate-fade-in'>
                Track Your{' '}
                <span className='text-emerald-600'>Local Cricket</span> Matches
              </h1>
              <p className='text-xl text-gray-600 mt-4 mb-8 animate-fade-in delay-100'>
                A free, community-powered platform for scoring matches, tracking
                player stats, and building your local cricket community.
              </p>
              <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in delay-200'>
                <Link
                  to='/matches'
                  className='bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium text-center transition duration-300 transform hover:-translate-y-1'
                >
                  Start Scoring
                </Link>
                <Link
                  to='/about'
                  className='border border-gray-300 hover:border-emerald-500 text-gray-700 hover:text-emerald-600 px-6 py-3 rounded-lg font-medium text-center transition duration-300'
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className='md:w-1/2 flex justify-center animate-fade-in delay-300'>
              <div className='relative'>
                <div className='absolute -inset-4 bg-emerald-100 rounded-2xl rotate-3 opacity-70'></div>
                <img
                  src='https://printawallpaper.com/wp-content/uploads/2020/07/cricket_ball.jpg'
                  alt='Cricket match in progress'
                  className='relative rounded-2xl shadow-xl w-full max-w-md'
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='py-12 bg-white'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center'>
              <div className='text-4xl font-bold text-emerald-600 mb-2'>
                {stats.matches}+
              </div>
              <div className='text-gray-600'>Matches Tracked</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl font-bold text-emerald-600 mb-2'>
                {stats.players}+
              </div>
              <div className='text-gray-600'>Players Registered</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl font-bold text-emerald-600 mb-2'>
                {stats.communities}+
              </div>
              <div className='text-gray-600'>Communities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl font-bold text-gray-900'>
              Everything You Need for Local Cricket
            </h2>
            <p className='text-xl text-gray-600 mt-4'>
              Designed by cricket enthusiasts for cricket communities
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 bg-gray-50 rounded-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 ${
                  activeFeature === index
                    ? 'ring-2 ring-emerald-500 shadow-lg'
                    : 'hover:shadow-md'
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className='flex justify-center mb-4'>{feature.icon}</div>
                <h3 className='text-xl font-semibold text-center text-gray-900 mb-3'>
                  {feature.title}
                </h3>
                <p className='text-gray-600 text-center'>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl font-bold text-gray-900'>
              Simple Enough for Everyone
            </h2>
            <p className='text-xl text-gray-600 mt-4'>
              Start scoring matches in three easy steps
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center group'>
              <div className='w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white'>
                1
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300'>
                Create Match
              </h3>
              <p className='text-gray-600'>
                Set up a new match with teams and players
              </p>
            </div>
            <div className='text-center group'>
              <div className='w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white'>
                2
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300'>
                Score Ball by Ball
              </h3>
              <p className='text-gray-600'>
                Use our simple interface to record each delivery
              </p>
            </div>
            <div className='text-center group'>
              <div className='w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white'>
                3
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300'>
                Share & Analyze
              </h3>
              <p className='text-gray-600'>
                View stats and share with your team and community
              </p>
            </div>
          </div>

          <div className='text-center mt-12'>
            <Link
              to='/guide'
              className='inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium group'
            >
              See full user guide
              <svg
                className='w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M14 5l7 7m0 0l-7 7m7-7H3'
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl font-bold text-gray-900'>
              Loved by Local Cricket Communities
            </h2>
            <p className='text-xl text-gray-600 mt-4'>
              What players and organizers are saying
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className='bg-gray-50 p-6 rounded-xl transition-all duration-300 hover:shadow-lg'
              >
                <div className='flex items-center mb-4'>
                  <div className='w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center font-semibold text-emerald-800 mr-4'>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className='font-semibold text-gray-900'>
                      {testimonial.name}
                    </div>
                    <div className='text-sm text-gray-600'>
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className='text-gray-600 italic'>"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 bg-gradient-to-r from-emerald-600 to-emerald-700'>
        <div className='max-w-4xl mx-auto text-center px-4'>
          <h2 className='text-3xl font-bold text-white mb-6'>
            Ready to Transform Your Local Cricket Experience?
          </h2>
          <p className='text-xl text-emerald-100 mb-8'>
            Join thousands of community cricket enthusiasts already using our
            platform
          </p>
          <div className='flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4'>
            <Link
              to='/signup'
              className='bg-white text-emerald-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition duration-300 transform hover:-translate-y-1'
            >
              Create Free Account
            </Link>
            <Link
              to='/matches'
              className='border border-white text-white hover:bg-emerald-500 px-6 py-3 rounded-lg font-medium transition duration-300'
            >
              Explore Demo Match
            </Link>
          </div>
          <p className='text-emerald-100 text-sm mt-6'>
            No credit card required. Forever free for community cricket.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-gray-400 py-12'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
            <div>
              <div className='flex items-center mb-4'>
                <div className='bg-white rounded-full p-1 mr-2'>
                  <svg
                    className='h-8 w-8 text-emerald-600'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                </div>
                <span className='text-white text-xl font-bold'>
                  CricketTracker
                </span>
              </div>
              <p className='text-sm'>
                The free, community-powered platform for local cricket scoring
                and statistics.
              </p>
            </div>
            <div>
              <h3 className='text-white font-semibold mb-4'>Features</h3>
              <ul className='space-y-2'>
                <li>
                  <Link
                    to='/live-scoring'
                    className='hover:text-white transition duration-150'
                  >
                    Live Scoring
                  </Link>
                </li>
                <li>
                  <Link
                    to='/player-stats'
                    className='hover:text-white transition duration-150'
                  >
                    Player Statistics
                  </Link>
                </li>
                <li>
                  <Link
                    to='/team-management'
                    className='hover:text-white transition duration-150'
                  >
                    Team Management
                  </Link>
                </li>
                <li>
                  <Link
                    to='/community'
                    className='hover:text-white transition duration-150'
                  >
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className='text-white font-semibold mb-4'>Resources</h3>
              <ul className='space-y-2'>
                <li>
                  <Link
                    to='/help'
                    className='hover:text-white transition duration-150'
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    to='/tutorials'
                    className='hover:text-white transition duration-150'
                  >
                    Video Tutorials
                  </Link>
                </li>
                <li>
                  <Link
                    to='/blog'
                    className='hover:text-white transition duration-150'
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to='/contact'
                    className='hover:text-white transition duration-150'
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className='text-white font-semibold mb-4'>Legal</h3>
              <ul className='space-y-2'>
                <li>
                  <Link
                    to='/privacy'
                    className='hover:text-white transition duration-150'
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to='/terms'
                    className='hover:text-white transition duration-150'
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    to='/cookies'
                    className='hover:text-white transition duration-150'
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-t border-gray-800 mt-8 pt-8 text-sm text-center'>
            <p>
              © {new Date().getFullYear()} CricketTracker. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  )
}

export default Home
