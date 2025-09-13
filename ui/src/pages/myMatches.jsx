import { useState } from 'react'

const MyMatches = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [sortBy, setSortBy] = useState('date')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showAddMatchModal, setShowAddMatchModal] = useState(false)

  // Sample matches data
  const [userMatches, setUserMatches] = useState([
    {
      id: 1,
      date: '12 Jun 2023',
      format: 'T20',
      team1: {
        name: 'Hawks CC',
        score: '187/6',
        overs: '20.0',
        result: 'won'
      },
      team2: {
        name: 'Eagles CC',
        score: '145/8',
        overs: '20.0',
        result: 'lost'
      },
      venue: 'Community Park Ground',
      tournament: 'Summer T20 Cup',
      userPerformance: {
        runs: 68,
        balls: 72,
        fours: 7,
        sixes: 1,
        wickets: 2,
        economy: 6.2,
        catches: 1,
        role: 'All-rounder'
      },
      status: 'completed',
      highlights: ['Scored 68 runs', 'Took 2 wickets', 'Man of the Match']
    },
    {
      id: 2,
      date: '5 Jun 2023',
      format: 'T20',
      team1: {
        name: 'Hawks CC',
        score: '162/7',
        overs: '20.0',
        result: 'lost'
      },
      team2: {
        name: 'Lions CC',
        score: '163/5',
        overs: '19.2',
        result: 'won'
      },
      venue: 'Riverside Oval',
      tournament: 'Summer T20 Cup',
      userPerformance: {
        runs: 34,
        balls: 28,
        fours: 4,
        sixes: 0,
        wickets: 1,
        economy: 7.5,
        catches: 0,
        role: 'All-rounder'
      },
      status: 'completed',
      highlights: ['Scored 34 runs', 'Took 1 wicket']
    },
    {
      id: 3,
      date: '29 May 2023',
      format: 'One Day',
      team1: {
        name: 'Hawks CC',
        score: '245/8',
        overs: '50.0',
        result: 'won'
      },
      team2: {
        name: 'Tigers CC',
        score: '198/10',
        overs: '45.3',
        result: 'lost'
      },
      venue: 'Central Sports Complex',
      tournament: 'Community League',
      userPerformance: {
        runs: 45,
        balls: 56,
        fours: 5,
        sixes: 0,
        wickets: 0,
        economy: 5.2,
        catches: 2,
        role: 'Batsman'
      },
      status: 'completed',
      highlights: ['Scored 45 runs', 'Took 2 catches']
    },
    {
      id: 4,
      date: '21 May 2023',
      format: 'One Day',
      team1: {
        name: 'Hawks CC',
        score: '192/10',
        overs: '43.4',
        result: 'lost'
      },
      team2: {
        name: 'Panthers CC',
        score: '193/5',
        overs: '41.2',
        result: 'won'
      },
      venue: 'Hilltop Ground',
      tournament: 'Community League',
      userPerformance: {
        runs: 28,
        balls: 42,
        fours: 2,
        sixes: 0,
        wickets: 3,
        economy: 4.8,
        catches: 1,
        role: 'All-rounder'
      },
      status: 'completed',
      highlights: ['Took 3 wickets', 'Economy rate of 4.8']
    },
    {
      id: 5,
      date: '19 Jun 2023',
      format: 'T20',
      team1: {
        name: 'Hawks CC',
        score: '-',
        overs: '-',
        result: '-'
      },
      team2: {
        name: 'Panthers CC',
        score: '-',
        overs: '-',
        result: '-'
      },
      venue: 'Community Park Ground',
      tournament: 'Summer T20 Cup - Semi Final',
      userPerformance: {
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        wickets: 0,
        economy: 0,
        catches: 0,
        role: 'All-rounder'
      },
      status: 'upcoming'
    },
    {
      id: 6,
      date: '14 May 2023',
      format: 'T20',
      team1: {
        name: 'Hawks CC',
        score: '175/4',
        overs: '20.0',
        result: 'won'
      },
      team2: {
        name: 'Warriors CC',
        score: '142/9',
        overs: '20.0',
        result: 'lost'
      },
      venue: 'Riverside Oval',
      tournament: 'Friendly Match',
      userPerformance: {
        runs: 52,
        balls: 44,
        fours: 6,
        sixes: 1,
        wickets: 0,
        economy: 8.2,
        catches: 0,
        role: 'Batsman'
      },
      status: 'completed',
      highlights: ['Scored 52 runs', 'Hit 6 fours and 1 six']
    }
  ])

  // Filter matches based on active filter
  const filteredMatches = userMatches.filter(match => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'completed') return match.status === 'completed'
    if (activeFilter === 'upcoming') return match.status === 'upcoming'
    if (activeFilter === 't20') return match.format === 'T20'
    if (activeFilter === 'oneDay') return match.format === 'One Day'
    return true
  })

  // Sort matches based on selected sort option
  const sortedMatches = [...filteredMatches].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date) - new Date(a.date)
    } else if (sortBy === 'performance') {
      return (
        b.userPerformance.runs +
        b.userPerformance.wickets * 25 -
        (a.userPerformance.runs + a.userPerformance.wickets * 25)
      )
    }
    return 0
  })

  // Calculate user statistics
  const userStats = {
    totalMatches: userMatches.filter(m => m.status === 'completed').length,
    wins: userMatches.filter(
      m => m.status === 'completed' && m.team1.result === 'won'
    ).length,
    losses: userMatches.filter(
      m => m.status === 'completed' && m.team1.result === 'lost'
    ).length,
    totalRuns: userMatches.reduce(
      (sum, match) => sum + match.userPerformance.runs,
      0
    ),
    totalWickets: userMatches.reduce(
      (sum, match) => sum + match.userPerformance.wickets,
      0
    ),
    average: (
      userMatches.reduce((sum, match) => sum + match.userPerformance.runs, 0) /
      userMatches.filter(m => m.status === 'completed').length
    ).toFixed(2)
  }

  // Handle delete match
  const handleDeleteMatch = () => {
    if (selectedMatch) {
      setUserMatches(userMatches.filter(match => match.id !== selectedMatch.id))
      setSelectedMatch(null)
      setShowDeleteModal(false)
    }
  }

  // Modal component
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null

    return (
      <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
        <div className='bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto'>
          <div className='flex justify-between items-center p-6 border-b'>
            <h3 className='text-xl font-bold text-gray-800'>{title}</h3>
            <button
              onClick={onClose}
              className='text-gray-500 hover:text-gray-700'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              </svg>
            </button>
          </div>
          <div className='p-6'>{children}</div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50 pt-20 pb-10 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
            <div className='flex-1'>
              <h1 className='text-2xl font-bold text-gray-800'>My Matches</h1>
              <p className='text-gray-600 mt-1'>
                Track your cricket performance and match history
              </p>
            </div>

            <div className='mt-4 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
              <div className='bg-emerald-50 p-3 rounded-lg flex-1 min-w-[220px]'>
                <div className='text-sm text-emerald-800 flex flex-wrap gap-2'>
                  <span className='font-semibold bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalMatches} matches
                  </span>
                  <span className='text-green-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.wins} wins
                  </span>
                  <span className='text-red-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.losses} losses
                  </span>
                  <span className='text-blue-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalRuns} runs
                  </span>
                  <span className='text-purple-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalWickets} wickets
                  </span>
                </div>
              </div>

              <button className='bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 6v6m0 0v6m0-6h6m-6 0H6'
                  />
                </svg>
                New Match
              </button>
            </div>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className='bg-white rounded-xl shadow-md p-4 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0'>
            <div className='flex flex-wrap gap-2'>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  activeFilter === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveFilter('all')}
              >
                All Matches
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  activeFilter === 'completed'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveFilter('completed')}
              >
                Completed
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  activeFilter === 'upcoming'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveFilter('upcoming')}
              >
                Upcoming
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  activeFilter === 't20'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveFilter('t20')}
              >
                T20
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  activeFilter === 'oneDay'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveFilter('oneDay')}
              >
                One Day
              </button>
            </div>

            <div className='flex items-center space-x-2'>
              <span className='text-sm text-gray-600'>Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className='bg-gray-100 border-0 rounded-lg px-3 py-1 text-sm'
              >
                <option value='date'>Date</option>
                <option value='performance'>Performance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Matches Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6'>
          {sortedMatches.map(match => (
            <div
              key={match.id}
              className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition duration-150 hover:scale-105 ${
                selectedMatch?.id === match.id ? 'ring-2 ring-emerald-500' : ''
              }`}
              onClick={() => setSelectedMatch(match)}
            >
              {/* Match Header */}
              <div
                className={`p-4 ${
                  match.status === 'completed'
                    ? match.team1.result === 'won'
                      ? 'bg-green-100'
                      : 'bg-red-100'
                    : 'bg-blue-100'
                }`}
              >
                <div className='flex justify-between items-center'>
                  <span className='text-xs font-semibold px-2 py-1 rounded-full bg-white'>
                    {match.format}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      match.status === 'completed'
                        ? match.team1.result === 'won'
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                        : 'bg-blue-500 text-white'
                    }`}
                  >
                    {match.status === 'completed'
                      ? match.team1.result === 'won'
                        ? 'Won'
                        : 'Lost'
                      : 'Upcoming'}
                  </span>
                </div>
                <div className='mt-2 text-sm text-gray-600'>
                  {match.date} • {match.venue}
                </div>
                {match.tournament && (
                  <div className='text-xs text-gray-500 mt-1'>
                    {match.tournament}
                  </div>
                )}
              </div>

              {/* Teams and Score */}
              <div className='p-4'>
                <div className='flex justify-between items-center mb-3'>
                  <div className='font-semibold'>{match.team1.name}</div>
                  <div className='font-bold'>{match.team1.score}</div>
                </div>
                <div className='flex justify-between items-center'>
                  <div className='font-semibold'>{match.team2.name}</div>
                  <div className='font-bold'>{match.team2.score}</div>
                </div>

                {match.status === 'completed' && (
                  <div
                    className={`text-sm mt-3 ${
                      match.team1.result === 'won'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {match.team1.result === 'won' ? 'Won by ' : 'Lost by '}
                    {Math.abs(
                      parseInt(match.team1.score.split('/')[0]) -
                        parseInt(match.team2.score.split('/')[0])
                    )}{' '}
                    runs
                  </div>
                )}
              </div>

              {/* User Performance Summary */}
              {match.status === 'completed' && (
                <div className='px-4 pb-4'>
                  <div className='text-xs text-gray-500 mb-1'>
                    Your Performance
                  </div>
                  <div className='flex justify-between text-sm'>
                    <div>
                      <span className='font-semibold'>
                        {match.userPerformance.runs}
                      </span>{' '}
                      runs
                    </div>
                    <div>
                      <span className='font-semibold'>
                        {match.userPerformance.wickets}
                      </span>{' '}
                      wickets
                    </div>
                    <div>
                      <span className='font-semibold'>
                        {match.userPerformance.catches}
                      </span>{' '}
                      catches
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Match Details */}
        {selectedMatch && (
          <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
            <div className='flex justify-between items-start mb-6'>
              <div>
                <h2 className='text-xl font-bold text-gray-800'>
                  Match Details
                </h2>
                <p className='text-gray-600'>
                  {selectedMatch.date} • {selectedMatch.venue}
                  {selectedMatch.tournament && ` • ${selectedMatch.tournament}`}
                </p>
              </div>
              <button
                className='text-gray-500 hover:text-gray-700'
                onClick={() => setSelectedMatch(null)}
              >
                <svg
                  className='w-6 h-6'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            {/* Match Summary */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
              <div className='bg-gray-50 p-4 rounded-lg'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Match Summary
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Format:</span>
                    <span className='font-semibold'>
                      {selectedMatch.format}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Result:</span>
                    <span
                      className={
                        selectedMatch.team1.result === 'won'
                          ? 'text-green-600 font-semibold'
                          : 'text-red-600 font-semibold'
                      }
                    >
                      {selectedMatch.team1.name}{' '}
                      {selectedMatch.team1.result === 'won' ? 'won' : 'lost'}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Venue:</span>
                    <span className='font-semibold'>{selectedMatch.venue}</span>
                  </div>
                  {selectedMatch.tournament && (
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Tournament:</span>
                      <span className='font-semibold'>
                        {selectedMatch.tournament}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Your Performance */}
              <div className='bg-gray-50 p-4 rounded-lg'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Your Performance
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Role:</span>
                    <span className='font-semibold'>
                      {selectedMatch.userPerformance.role}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Runs:</span>
                    <span className='font-semibold'>
                      {selectedMatch.userPerformance.runs}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Balls:</span>
                    <span className='font-semibold'>
                      {selectedMatch.userPerformance.balls}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Strike Rate:</span>
                    <span className='font-semibold'>
                      {(
                        (selectedMatch.userPerformance.runs /
                          selectedMatch.userPerformance.balls) *
                        100
                      ).toFixed(2)}
                    </span>
                  </div>
                  {selectedMatch.userPerformance.wickets > 0 && (
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Wickets:</span>
                      <span className='font-semibold'>
                        {selectedMatch.userPerformance.wickets}
                      </span>
                    </div>
                  )}
                  {selectedMatch.userPerformance.catches > 0 && (
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Catches:</span>
                      <span className='font-semibold'>
                        {selectedMatch.userPerformance.catches}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Performance Highlights */}
            {selectedMatch.highlights && selectedMatch.highlights.length > 0 && (
              <div className='bg-amber-50 p-4 rounded-lg mb-6'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Performance Highlights
                </h3>
                <ul className='list-disc list-inside space-y-1'>
                  {selectedMatch.highlights.map((highlight, index) => (
                    <li key={index} className='text-amber-800'>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Match Actions */}
            <div className='flex space-x-4'>
              <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium'>
                View Full Scorecard
              </button>
              <button
                className='border border-gray-300 hover:border-emerald-500 text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium'
                onClick={() => setShowEditModal(true)}
              >
                Edit Match Details
              </button>
              <button
                className='border border-gray-300 hover:border-red-500 text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-medium'
                onClick={() => setShowDeleteModal(true)}
              >
                Delete Match
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {sortedMatches.length === 0 && (
          <div className='bg-white rounded-xl shadow-md p-8 text-center'>
            <svg
              className='w-16 h-16 text-gray-400 mx-auto mb-4'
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
            <h3 className='text-lg font-semibold text-gray-800 mb-2'>
              No matches found
            </h3>
            <p className='text-gray-600 mb-4'>
              You haven't played any matches yet or no matches match your
              current filters.
            </p>
            <button
              className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium'
              onClick={() => setShowAddMatchModal(true)}
            >
              Add Your First Match
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title='Delete Match'
      >
        <div className='space-y-4'>
          <p className='text-gray-600'>
            Are you sure you want to delete this match? This action cannot be
            undone.
          </p>
          <div className='flex justify-end space-x-3'>
            <button
              className='px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100'
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
            <button
              className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700'
              onClick={handleDeleteMatch}
            >
              Delete Match
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Match Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title='Edit Match Details'
      >
        <div className='space-y-4'>
          <p className='text-gray-600'>
            This feature is coming soon! You'll be able to edit match details
            here.
          </p>
          <div className='flex justify-end'>
            <button
              className='px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700'
              onClick={() => setShowEditModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* Add Match Modal */}
      <Modal
        isOpen={showAddMatchModal}
        onClose={() => setShowAddMatchModal(false)}
        title='Add New Match'
      >
        <div className='space-y-4'>
          <p className='text-gray-600'>
            This feature is coming soon! You'll be able to add new matches here.
          </p>
          <div className='flex justify-end'>
            <button
              className='px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700'
              onClick={() => setShowAddMatchModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default MyMatches
