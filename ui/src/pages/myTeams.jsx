import { useState } from 'react'

const MyTeams = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [activeTeamTab, setActiveTeamTab] = useState('overview')

  // Sample teams data
  const [userTeams, setUserTeams] = useState([
    {
      id: 1,
      name: 'Hawks CC',
      role: 'Captain',
      joinDate: 'Jan 15, 2021',
      matches: 24,
      wins: 16,
      losses: 8,
      winPercentage: 66.7,
      players: 15,
      upcomingMatches: 2,
      performance: {
        runs: 876,
        wickets: 18,
        catches: 12,
        highestScore: 124,
        bestBowling: '4/32'
      },
      recentActivity: [
        {
          type: 'match',
          text: 'Won against Eagles CC by 42 runs',
          date: '2 days ago'
        },
        {
          type: 'player',
          text: 'R. Patel joined the team',
          date: '5 days ago'
        },
        {
          type: 'match',
          text: 'Lost to Lions CC by 3 wickets',
          date: '1 week ago'
        }
      ],
      members: [
        {
          id: 1,
          name: 'Alex Turner',
          role: 'Captain',
          joined: '2021',
          matches: 24,
          runs: 876,
          wickets: 18
        },
        {
          id: 2,
          name: 'R. Patel',
          role: 'Vice Captain',
          joined: '2022',
          matches: 18,
          runs: 432,
          wickets: 12
        },
        {
          id: 3,
          name: 'J. Smith',
          role: 'Player',
          joined: '2021',
          matches: 22,
          runs: 654,
          wickets: 5
        },
        {
          id: 4,
          name: 'M. Khan',
          role: 'Player',
          joined: '2022',
          matches: 16,
          runs: 234,
          wickets: 22
        },
        {
          id: 5,
          name: 'L. Silva',
          role: 'Player',
          joined: '2023',
          matches: 8,
          runs: 156,
          wickets: 8
        }
      ]
    },
    {
      id: 2,
      name: 'Office XI',
      role: 'Player',
      joinDate: 'Mar 10, 2022',
      matches: 12,
      wins: 7,
      losses: 5,
      winPercentage: 58.3,
      players: 11,
      upcomingMatches: 1,
      performance: {
        runs: 342,
        wickets: 8,
        catches: 6,
        highestScore: 78,
        bestBowling: '3/25'
      },
      recentActivity: [
        {
          type: 'match',
          text: 'Won against Finance Titans by 5 wickets',
          date: '4 days ago'
        },
        {
          type: 'announcement',
          text: 'Next match scheduled for June 25',
          date: '1 week ago'
        }
      ],
      members: [
        {
          id: 1,
          name: 'M. Johnson',
          role: 'Captain',
          joined: '2020',
          matches: 32,
          runs: 987,
          wickets: 15
        },
        {
          id: 2,
          name: 'Alex Turner',
          role: 'Player',
          joined: '2022',
          matches: 12,
          runs: 342,
          wickets: 8
        },
        {
          id: 3,
          name: 'S. Williams',
          role: 'Player',
          joined: '2021',
          matches: 24,
          runs: 567,
          wickets: 12
        },
        {
          id: 4,
          name: 'D. Brown',
          role: 'Player',
          joined: '2022',
          matches: 15,
          runs: 278,
          wickets: 5
        },
        {
          id: 5,
          name: 'P. Kumar',
          role: 'Player',
          joined: '2023',
          matches: 6,
          runs: 98,
          wickets: 3
        }
      ]
    },
    {
      id: 3,
      name: 'Community All Stars',
      role: 'Vice Captain',
      joinDate: 'Aug 5, 2022',
      matches: 8,
      wins: 5,
      losses: 3,
      winPercentage: 62.5,
      players: 13,
      upcomingMatches: 0,
      performance: {
        runs: 256,
        wickets: 6,
        catches: 4,
        highestScore: 67,
        bestBowling: '2/18'
      },
      recentActivity: [
        {
          type: 'tournament',
          text: 'Reached semi-finals in Summer Cup',
          date: '2 weeks ago'
        },
        { type: 'player', text: 'T. Ahmed left the team', date: '3 weeks ago' }
      ],
      members: [
        {
          id: 1,
          name: 'R. Sharma',
          role: 'Captain',
          joined: '2021',
          matches: 18,
          runs: 765,
          wickets: 9
        },
        {
          id: 2,
          name: 'Alex Turner',
          role: 'Vice Captain',
          joined: '2022',
          matches: 8,
          runs: 256,
          wickets: 6
        },
        {
          id: 3,
          name: 'K. Perera',
          role: 'Player',
          joined: '2022',
          matches: 12,
          runs: 432,
          wickets: 14
        },
        {
          id: 4,
          name: 'B. Taylor',
          role: 'Player',
          joined: '2023',
          matches: 5,
          runs: 123,
          wickets: 2
        },
        {
          id: 5,
          name: 'J. Anderson',
          role: 'Player',
          joined: '2022',
          matches: 10,
          runs: 187,
          wickets: 11
        }
      ]
    }
  ])

  // Filter teams based on active filter
  const filteredTeams = userTeams.filter(team => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'captain') return team.role === 'Captain'
    if (activeFilter === 'player') return team.role === 'Player'
    if (activeFilter === 'vice_captain') return team.role === 'Vice Captain'
    return true
  })

  // Calculate user statistics
  const userStats = {
    totalTeams: userTeams.length,
    asCaptain: userTeams.filter(t => t.role === 'Captain').length,
    asPlayer: userTeams.filter(t => t.role === 'Player').length,
    totalMatches: userTeams.reduce((sum, team) => sum + team.matches, 0),
    totalWins: userTeams.reduce((sum, team) => sum + team.wins, 0),
    winPercentage: (
      (userTeams.reduce((sum, team) => sum + team.wins, 0) /
        userTeams.reduce((sum, team) => sum + team.matches, 0)) *
      100
    ).toFixed(1)
  }

  return (
    <div className='min-h-screen bg-gray-50 pt-20 pb-10 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
            <div className='flex-1'>
              <h1 className='text-2xl font-bold text-gray-800'>My Teams</h1>
              <p className='text-gray-600 mt-1'>
                Manage your teams and track their performance
              </p>
            </div>

            <div className='mt-4 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
              <div className='bg-emerald-50 p-3 rounded-lg flex-1 min-w-[260px]'>
                <div className='text-sm text-emerald-800 flex flex-wrap gap-2'>
                  <span className='font-semibold bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalTeams} teams
                  </span>
                  <span className='text-blue-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.asCaptain} as captain
                  </span>
                  <span className='text-purple-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.asPlayer} as player
                  </span>
                  <span className='text-amber-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.totalMatches} matches
                  </span>
                  <span className='text-green-600 bg-white px-2 py-1 rounded-md shadow-sm'>
                    {userStats.winPercentage}% win rate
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
                    d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                  />
                </svg>
                Create Team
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
              All Teams
            </button>
            <button
              className={`px-3 py-1 rounded-lg text-sm ${
                activeFilter === 'captain'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setActiveFilter('captain')}
            >
              As Captain
            </button>
            <button
              className={`px-3 py-1 rounded-lg text-sm ${
                activeFilter === 'vice_captain'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setActiveFilter('vice_captain')}
            >
              As Vice Captain
            </button>
            <button
              className={`px-3 py-1 rounded-lg text-sm ${
                activeFilter === 'player'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setActiveFilter('player')}
            >
              As Player
            </button>
          </div>
        </div>

        {/* Teams Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6'>
          {filteredTeams.map(team => (
            <div
              key={team.id}
              className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition duration-150 hover:scale-[1.02] ${
                selectedTeam?.id === team.id ? 'ring-2 ring-emerald-500' : ''
              }`}
              onClick={() => setSelectedTeam(team)}
            >
              {/* Team Header */}
              <div className='p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white'>
                <div className='flex justify-between items-center'>
                  <span className='text-xs font-semibold px-2 py-1 rounded-full bg-blue-400'>
                    {team.role}
                  </span>
                  <span className='text-xs font-semibold px-2 py-1 rounded-full bg-white text-blue-600'>
                    {team.players} players
                  </span>
                </div>
                <h3 className='text-lg font-bold mt-2'>{team.name}</h3>
                <div className='text-xs opacity-90 mt-1'>
                  Member since {team.joinDate}
                </div>
              </div>

              {/* Team Stats */}
              <div className='p-4'>
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-blue-600'>
                      {team.matches}
                    </div>
                    <div className='text-xs text-gray-600'>Matches</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-green-600'>
                      {team.wins}
                    </div>
                    <div className='text-xs text-gray-600'>Wins</div>
                  </div>
                </div>

                {/* Win Percentage */}
                <div className='mb-4'>
                  <div className='flex justify-between text-sm mb-1'>
                    <span className='text-gray-600'>Win Percentage</span>
                    <span className='font-semibold'>{team.winPercentage}%</span>
                  </div>
                  <div className='w-full bg-gray-200 rounded-full h-2'>
                    <div
                      className='h-2 rounded-full bg-green-500'
                      style={{ width: `${team.winPercentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Upcoming Matches */}
                {team.upcomingMatches > 0 && (
                  <div className='text-sm'>
                    <div className='text-gray-600'>Upcoming matches:</div>
                    <div className='font-semibold'>{team.upcomingMatches}</div>
                  </div>
                )}
              </div>

              {/* Your Performance */}
              <div className='px-4 pb-4'>
                <div className='text-xs text-gray-500 mb-1'>
                  Your Performance
                </div>
                <div className='flex justify-between text-sm'>
                  <div>
                    <span className='font-semibold'>
                      {team.performance.runs}
                    </span>{' '}
                    runs
                  </div>
                  <div>
                    <span className='font-semibold'>
                      {team.performance.wickets}
                    </span>{' '}
                    wkts
                  </div>
                  <div>
                    <span className='font-semibold'>
                      {team.performance.catches}
                    </span>{' '}
                    catches
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Details */}
        {selectedTeam && (
          <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
            <div className='flex justify-between items-start mb-6'>
              <div>
                <h2 className='text-xl font-bold text-gray-800'>
                  {selectedTeam.name}
                </h2>
                <p className='text-gray-600'>
                  Member since {selectedTeam.joinDate} • {selectedTeam.role}
                </p>
              </div>
              <button
                className='text-gray-500 hover:text-gray-700'
                onClick={() => setSelectedTeam(null)}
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

            {/* Team Tabs */}
            <div className='border-b border-gray-200 mb-6'>
              <div className='flex space-x-4'>
                <button
                  className={`pb-2 px-1 ${
                    activeTeamTab === 'overview'
                      ? 'border-b-2 border-emerald-500 text-emerald-600 font-medium'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTeamTab('overview')}
                >
                  Overview
                </button>
                <button
                  className={`pb-2 px-1 ${
                    activeTeamTab === 'members'
                      ? 'border-b-2 border-emerald-500 text-emerald-600 font-medium'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTeamTab('members')}
                >
                  Members ({selectedTeam.members.length})
                </button>
                <button
                  className={`pb-2 px-1 ${
                    activeTeamTab === 'performance'
                      ? 'border-b-2 border-emerald-500 text-emerald-600 font-medium'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTeamTab('performance')}
                >
                  Performance
                </button>
                <button
                  className={`pb-2 px-1 ${
                    activeTeamTab === 'activity'
                      ? 'border-b-2 border-emerald-500 text-emerald-600 font-medium'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTeamTab('activity')}
                >
                  Recent Activity
                </button>
              </div>
            </div>

            {/* Overview Tab */}
            {activeTeamTab === 'overview' && (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='bg-gray-50 p-4 rounded-lg'>
                  <h3 className='font-semibold text-gray-800 mb-3'>
                    Team Stats
                  </h3>
                  <div className='space-y-3'>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Total Matches:</span>
                      <span className='font-semibold'>
                        {selectedTeam.matches}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Wins:</span>
                      <span className='font-semibold text-green-600'>
                        {selectedTeam.wins}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Losses:</span>
                      <span className='font-semibold text-red-600'>
                        {selectedTeam.losses}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Win Percentage:</span>
                      <span className='font-semibold'>
                        {selectedTeam.winPercentage}%
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Players:</span>
                      <span className='font-semibold'>
                        {selectedTeam.players}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Upcoming Matches:</span>
                      <span className='font-semibold'>
                        {selectedTeam.upcomingMatches}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='bg-gray-50 p-4 rounded-lg'>
                  <h3 className='font-semibold text-gray-800 mb-3'>
                    Your Performance
                  </h3>
                  <div className='space-y-3'>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Runs:</span>
                      <span className='font-semibold'>
                        {selectedTeam.performance.runs}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Wickets:</span>
                      <span className='font-semibold'>
                        {selectedTeam.performance.wickets}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Catches:</span>
                      <span className='font-semibold'>
                        {selectedTeam.performance.catches}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Highest Score:</span>
                      <span className='font-semibold'>
                        {selectedTeam.performance.highestScore}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Best Bowling:</span>
                      <span className='font-semibold'>
                        {selectedTeam.performance.bestBowling}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-gray-600'>Matches Played:</span>
                      <span className='font-semibold'>
                        {selectedTeam.matches}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Members Tab */}
            {activeTeamTab === 'members' && (
              <div className='overflow-x-auto'>
                <table className='w-full'>
                  <thead>
                    <tr className='bg-gray-100'>
                      <th className='text-left p-3'>Player</th>
                      <th className='text-left p-3'>Role</th>
                      <th className='text-left p-3'>Joined</th>
                      <th className='text-left p-3'>Matches</th>
                      <th className='text-left p-3'>Runs</th>
                      <th className='text-left p-3'>Wickets</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedTeam.members.map(member => (
                      <tr key={member.id} className='border-b'>
                        <td className='p-3 font-medium'>
                          {member.name}
                          {member.role === 'Captain' && (
                            <span className='ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full'>
                              C
                            </span>
                          )}
                          {member.role === 'Vice Captain' && (
                            <span className='ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full'>
                              VC
                            </span>
                          )}
                        </td>
                        <td className='p-3'>{member.role}</td>
                        <td className='p-3'>{member.joined}</td>
                        <td className='p-3'>{member.matches}</td>
                        <td className='p-3'>{member.runs}</td>
                        <td className='p-3'>{member.wickets}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Performance Tab */}
            {activeTeamTab === 'performance' && (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='bg-gray-100 h-64 rounded-lg flex items-center justify-center'>
                  <p className='text-gray-500'>
                    Team performance chart will be displayed here
                  </p>
                </div>
                <div className='bg-gray-100 h-64 rounded-lg flex items-center justify-center'>
                  <p className='text-gray-500'>
                    Individual contribution chart will be displayed here
                  </p>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTeamTab === 'activity' && (
              <div className='space-y-4'>
                {selectedTeam.recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className='border-b pb-4 last:border-0 last:pb-0'
                  >
                    <div className='flex items-start'>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          activity.type === 'match'
                            ? 'bg-blue-100 text-blue-600'
                            : activity.type === 'player'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-amber-100 text-amber-600'
                        }`}
                      >
                        {activity.type === 'match' && (
                          <svg
                            className='w-4 h-4'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M13 10V3L4 14h7v7l9-11h-7z'
                            />
                          </svg>
                        )}
                        {activity.type === 'player' && (
                          <svg
                            className='w-4 h-4'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                            />
                          </svg>
                        )}
                        {activity.type === 'tournament' && (
                          <svg
                            className='w-4 h-4'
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
                        )}
                        {activity.type === 'announcement' && (
                          <svg
                            className='w-4 h-4'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z'
                            />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className='text-gray-800'>{activity.text}</p>
                        <p className='text-xs text-gray-500 mt-1'>
                          {activity.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Team Actions */}
            <div className='mt-6 flex space-x-4'>
              <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium'>
                View Team Matches
              </button>
              <button className='border border-gray-300 hover:border-emerald-500 text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium'>
                Manage Team
              </button>
              <button className='border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium'>
                Share Team
              </button>
              <button className='border border-gray-300 hover:border-red-500 text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-medium'>
                Leave Team
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredTeams.length === 0 && (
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
                d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
              />
            </svg>
            <h3 className='text-lg font-semibold text-gray-800 mb-2'>
              No teams found
            </h3>
            <p className='text-gray-600 mb-4'>
              {activeFilter === 'all'
                ? "You haven't joined any teams yet."
                : `You don't have any teams where you're ${activeFilter.replace(
                    '_',
                    ' '
                  )}.`}
            </p>
            <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium'>
              Join a Team
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyTeams
