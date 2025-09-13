import { useState } from 'react'

const MyTournaments = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedTournament, setSelectedTournament] = useState(null)

  // Sample tournaments data
  const [userTournaments, setUserTournaments] = useState([
    {
      id: 1,
      name: 'Summer T20 Cup 2023',
      team: 'Hawks CC',
      format: 'T20',
      status: 'in_progress',
      startDate: 'Jun 1, 2023',
      endDate: 'Jun 30, 2023',
      matchesPlayed: 5,
      matchesTotal: 8,
      position: '3rd in Group A',
      nextMatch: 'vs Lions CC (Jun 22)',
      performance: {
        wins: 3,
        losses: 2,
        runs: 245,
        wickets: 7,
        highestScore: 78,
        bestBowling: '3/22'
      },
      teams: 8,
      points: 12,
      progress: 62,
      highlights: ['Top run-scorer for team', 'Man of the Match vs Eagles CC']
    },
    {
      id: 2,
      name: 'Community League 2023',
      team: 'Hawks CC',
      format: 'One Day',
      status: 'upcoming',
      startDate: 'Jul 15, 2023',
      endDate: 'Aug 20, 2023',
      matchesPlayed: 0,
      matchesTotal: 6,
      position: 'Not started',
      nextMatch: 'vs Panthers CC (Jul 15)',
      performance: {
        wins: 0,
        losses: 0,
        runs: 0,
        wickets: 0,
        highestScore: 0,
        bestBowling: '0/0'
      },
      teams: 6,
      points: 0,
      progress: 0,
      highlights: []
    },
    {
      id: 3,
      name: 'Spring Championship 2023',
      team: 'Hawks CC',
      format: 'One Day',
      status: 'completed',
      startDate: 'Mar 5, 2023',
      endDate: 'Apr 10, 2023',
      matchesPlayed: 7,
      matchesTotal: 7,
      position: 'Semi-finalists',
      nextMatch: 'Completed',
      performance: {
        wins: 4,
        losses: 3,
        runs: 312,
        wickets: 5,
        highestScore: 102,
        bestBowling: '2/28'
      },
      teams: 10,
      points: 16,
      progress: 100,
      highlights: ['Century vs Tigers CC', 'Most runs in team']
    },
    {
      id: 4,
      name: 'Winter Bash 2022',
      team: 'Hawks CC',
      format: 'T20',
      status: 'completed',
      startDate: 'Dec 1, 2022',
      endDate: 'Dec 18, 2022',
      matchesPlayed: 5,
      matchesTotal: 5,
      position: 'Group Stage (5th)',
      nextMatch: 'Completed',
      performance: {
        wins: 2,
        losses: 3,
        runs: 156,
        wickets: 4,
        highestScore: 64,
        bestBowling: '2/35'
      },
      teams: 8,
      points: 8,
      progress: 100,
      highlights: ['Fastest fifty of tournament (22 balls)']
    },
    {
      id: 5,
      name: 'Corporate Cup 2023',
      team: 'Office XI',
      format: 'T20',
      status: 'in_progress',
      startDate: 'May 10, 2023',
      endDate: 'Jun 15, 2023',
      matchesPlayed: 3,
      matchesTotal: 6,
      position: '2nd in Group B',
      nextMatch: 'vs Finance Titans (Jun 5)',
      performance: {
        wins: 2,
        losses: 1,
        runs: 128,
        wickets: 3,
        highestScore: 56,
        bestBowling: '2/18'
      },
      teams: 12,
      points: 10,
      progress: 50,
      highlights: ['Top scorer in last match']
    }
  ])

  // Filter tournaments based on active filter
  const filteredTournaments = userTournaments.filter(tournament => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'in_progress')
      return tournament.status === 'in_progress'
    if (activeFilter === 'upcoming') return tournament.status === 'upcoming'
    if (activeFilter === 'completed') return tournament.status === 'completed'
    if (activeFilter === 't20') return tournament.format === 'T20'
    if (activeFilter === 'oneDay') return tournament.format === 'One Day'
    return true
  })

  // Calculate user statistics
  const userStats = {
    totalTournaments: userTournaments.length,
    completed: userTournaments.filter(t => t.status === 'completed').length,
    inProgress: userTournaments.filter(t => t.status === 'in_progress').length,
    upcoming: userTournaments.filter(t => t.status === 'upcoming').length,
    totalWins: userTournaments.reduce((sum, t) => sum + t.performance.wins, 0),
    totalRuns: userTournaments.reduce((sum, t) => sum + t.performance.runs, 0),
    totalWickets: userTournaments.reduce(
      (sum, t) => sum + t.performance.wickets,
      0
    )
  }

  return (
    <div className='min-h-screen bg-gray-50 pt-20 pb-10 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
            <div className='flex-1'>
              <h1 className='text-2xl font-bold text-gray-800'>
                My Tournaments
              </h1>
              <p className='text-gray-600 mt-1'>
                Track your tournament participation and performance
              </p>
            </div>

            <div className='mt-4 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
              <div className='bg-emerald-50 p-3 rounded-lg flex-1 min-w-[240px]'>
                <div className='text-sm text-emerald-800 flex flex-wrap gap-2'>
                  <span className='font-semibold bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalTournaments} tournaments
                  </span>
                  <span className='text-blue-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.inProgress} in progress
                  </span>
                  <span className='text-green-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.completed} completed
                  </span>
                  <span className='text-amber-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.upcoming} upcoming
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
                    d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                  />
                </svg>
                Register Tournament
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className='bg-white rounded-xl shadow-md p-4 mb-6'>
          <div className='flex flex-wrap gap-2'>
            <button
              className={`px-3 py-1 rounded-lg text-sm ${
                activeFilter === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setActiveFilter('all')}
            >
              All Tournaments
            </button>
            <button
              className={`px-3 py-1 rounded-lg text-sm ${
                activeFilter === 'in_progress'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setActiveFilter('in_progress')}
            >
              In Progress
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
        </div>

        {/* Tournaments Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
          {filteredTournaments.map(tournament => (
            <div
              key={tournament.id}
              className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition duration-150 hover:scale-[1.02] ${
                selectedTournament?.id === tournament.id
                  ? 'ring-2 ring-emerald-500'
                  : ''
              }`}
              onClick={() => setSelectedTournament(tournament)}
            >
              {/* Tournament Header */}
              <div
                className={`p-4 ${
                  tournament.status === 'in_progress'
                    ? 'bg-blue-100'
                    : tournament.status === 'upcoming'
                    ? 'bg-amber-100'
                    : 'bg-green-100'
                }`}
              >
                <div className='flex justify-between items-center'>
                  <span className='text-xs font-semibold px-2 py-1 rounded-full bg-white'>
                    {tournament.format}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      tournament.status === 'in_progress'
                        ? 'bg-blue-500 text-white'
                        : tournament.status === 'upcoming'
                        ? 'bg-amber-500 text-white'
                        : 'bg-green-500 text-white'
                    }`}
                  >
                    {tournament.status === 'in_progress'
                      ? 'In Progress'
                      : tournament.status === 'upcoming'
                      ? 'Upcoming'
                      : 'Completed'}
                  </span>
                </div>
                <h3 className='text-lg font-bold text-gray-800 mt-2'>
                  {tournament.name}
                </h3>
                <div className='text-sm text-gray-600 mt-1'>
                  {tournament.startDate} - {tournament.endDate}
                </div>
                <div className='text-xs text-gray-500 mt-1'>
                  {tournament.teams} teams • {tournament.matchesTotal} matches
                </div>
              </div>

              {/* Team and Progress */}
              <div className='p-4'>
                <div className='flex justify-between items-center mb-3'>
                  <div className='text-sm text-gray-600'>Team</div>
                  <div className='font-semibold'>{tournament.team}</div>
                </div>

                <div className='flex justify-between items-center mb-4'>
                  <div className='text-sm text-gray-600'>Position</div>
                  <div className='font-semibold'>{tournament.position}</div>
                </div>

                {/* Progress Bar */}
                {tournament.status !== 'upcoming' && (
                  <>
                    <div className='text-sm text-gray-600 mb-1'>
                      Progress: {tournament.matchesPlayed}/
                      {tournament.matchesTotal} matches
                    </div>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div
                        className={`h-2 rounded-full ${
                          tournament.status === 'in_progress'
                            ? 'bg-blue-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${tournament.progress}%` }}
                      ></div>
                    </div>
                  </>
                )}

                {/* Next Match */}
                {tournament.status !== 'completed' && (
                  <div className='mt-4 text-sm'>
                    <div className='text-gray-600'>Next Match:</div>
                    <div className='font-semibold'>{tournament.nextMatch}</div>
                  </div>
                )}
              </div>

              {/* Performance Summary */}
              {tournament.status !== 'upcoming' && (
                <div className='px-4 pb-4'>
                  <div className='text-xs text-gray-500 mb-1'>
                    Your Performance
                  </div>
                  <div className='flex justify-between text-sm'>
                    <div>
                      <span className='font-semibold'>
                        {tournament.performance.wins}
                      </span>{' '}
                      wins
                    </div>
                    <div>
                      <span className='font-semibold'>
                        {tournament.performance.runs}
                      </span>{' '}
                      runs
                    </div>
                    <div>
                      <span className='font-semibold'>
                        {tournament.performance.wickets}
                      </span>{' '}
                      wkts
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tournament Details */}
        {selectedTournament && (
          <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
            <div className='flex justify-between items-start mb-6'>
              <div>
                <h2 className='text-xl font-bold text-gray-800'>
                  {selectedTournament.name}
                </h2>
                <p className='text-gray-600'>
                  {selectedTournament.startDate} - {selectedTournament.endDate}{' '}
                  • {selectedTournament.format}
                </p>
              </div>
              <button
                className='text-gray-500 hover:text-gray-700'
                onClick={() => setSelectedTournament(null)}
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

            {/* Tournament Summary */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
              <div className='bg-gray-50 p-4 rounded-lg'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Tournament Info
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Format:</span>
                    <span className='font-semibold'>
                      {selectedTournament.format}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Status:</span>
                    <span
                      className={`font-semibold ${
                        selectedTournament.status === 'in_progress'
                          ? 'text-blue-600'
                          : selectedTournament.status === 'upcoming'
                          ? 'text-amber-600'
                          : 'text-green-600'
                      }`}
                    >
                      {selectedTournament.status === 'in_progress'
                        ? 'In Progress'
                        : selectedTournament.status === 'upcoming'
                        ? 'Upcoming'
                        : 'Completed'}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Team:</span>
                    <span className='font-semibold'>
                      {selectedTournament.team}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Teams:</span>
                    <span className='font-semibold'>
                      {selectedTournament.teams}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Matches:</span>
                    <span className='font-semibold'>
                      {selectedTournament.matchesPlayed}/
                      {selectedTournament.matchesTotal}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Position:</span>
                    <span className='font-semibold'>
                      {selectedTournament.position}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Points:</span>
                    <span className='font-semibold'>
                      {selectedTournament.points}
                    </span>
                  </div>
                </div>
              </div>

              {/* Your Performance */}
              <div className='bg-gray-50 p-4 rounded-lg'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Your Performance
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Matches:</span>
                    <span className='font-semibold'>
                      {selectedTournament.matchesPlayed}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Wins/Losses:</span>
                    <span className='font-semibold'>
                      {selectedTournament.performance.wins}/
                      {selectedTournament.performance.losses}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Runs:</span>
                    <span className='font-semibold'>
                      {selectedTournament.performance.runs}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Wickets:</span>
                    <span className='font-semibold'>
                      {selectedTournament.performance.wickets}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Highest Score:</span>
                    <span className='font-semibold'>
                      {selectedTournament.performance.highestScore}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Best Bowling:</span>
                    <span className='font-semibold'>
                      {selectedTournament.performance.bestBowling}
                    </span>
                  </div>
                  {selectedTournament.status !== 'upcoming' && (
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Win Percentage:</span>
                      <span className='font-semibold'>
                        {(
                          (selectedTournament.performance.wins /
                            selectedTournament.matchesPlayed) *
                          100
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            {selectedTournament.status !== 'upcoming' && (
              <div className='bg-gray-50 p-4 rounded-lg mb-6'>
                <h3 className='font-semibold text-gray-800 mb-3'>
                  Tournament Progress
                </h3>
                <div className='flex justify-between text-sm mb-1'>
                  <span>
                    {selectedTournament.matchesPlayed} of{' '}
                    {selectedTournament.matchesTotal} matches played
                  </span>
                  <span>{selectedTournament.progress}%</span>
                </div>
                <div className='w-full bg-gray-200 rounded-full h-3'>
                  <div
                    className={`h-3 rounded-full ${
                      selectedTournament.status === 'in_progress'
                        ? 'bg-blue-500'
                        : 'bg-green-500'
                    }`}
                    style={{ width: `${selectedTournament.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Next Match */}
            {selectedTournament.status !== 'completed' && (
              <div className='bg-blue-50 p-4 rounded-lg mb-6'>
                <h3 className='font-semibold text-gray-800 mb-2'>Next Match</h3>
                <p className='text-blue-700 font-semibold'>
                  {selectedTournament.nextMatch}
                </p>
                {selectedTournament.status === 'in_progress' && (
                  <button className='mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium'>
                    View Match Details
                  </button>
                )}
              </div>
            )}

            {/* Performance Highlights */}
            {selectedTournament.highlights &&
              selectedTournament.highlights.length > 0 && (
                <div className='bg-amber-50 p-4 rounded-lg mb-6'>
                  <h3 className='font-semibold text-gray-800 mb-3'>
                    Your Highlights
                  </h3>
                  <ul className='list-disc list-inside space-y-1'>
                    {selectedTournament.highlights.map((highlight, index) => (
                      <li key={index} className='text-amber-800'>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Tournament Actions */}
            <div className='flex space-x-4'>
              <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium'>
                View Tournament Standings
              </button>
              <button className='border border-gray-300 hover:border-emerald-500 text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium'>
                View All Matches
              </button>
              <button className='border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium'>
                Share Tournament
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredTournaments.length === 0 && (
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
                d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
              />
            </svg>
            <h3 className='text-lg font-semibold text-gray-800 mb-2'>
              No tournaments found
            </h3>
            <p className='text-gray-600 mb-4'>
              {activeFilter === 'all'
                ? "You haven't participated in any tournaments yet."
                : `You don't have any ${activeFilter.replace(
                    '_',
                    ' '
                  )} tournaments.`}
            </p>
            <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium'>
              Join a Tournament
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyTournaments
