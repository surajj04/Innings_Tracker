import { useState, useEffect } from 'react'

const LocalCricketDashboard = () => {
  const [activeTab, setActiveTab] = useState('live')
  const [selectedMatch, setSelectedMatch] = useState(0)

  const [localMatches, setLocalMatches] = useState([
    {
      id: 1,
      team1: {
        name: 'Hawks CC',
        score: 187,
        wickets: 6,
        overs: 35.2,
        runRate: 5.29,
        players: [
          {
            name: 'J. Smith',
            runs: 68,
            balls: 72,
            fours: 7,
            sixes: 1,
            strikeRate: 94.44,
            isBatting: true
          },
          {
            name: 'R. Patel',
            runs: 42,
            balls: 51,
            fours: 4,
            sixes: 0,
            strikeRate: 82.35,
            isBatting: true
          },
          {
            name: 'T. Williams',
            runs: 35,
            balls: 40,
            fours: 3,
            sixes: 1,
            strikeRate: 87.5,
            isBatting: false
          }
        ],
        bowlers: [
          {
            name: 'M. Khan',
            overs: 7,
            maidens: 1,
            runs: 32,
            wickets: 2,
            economy: 4.57
          },
          {
            name: 'A. Sharma',
            overs: 8,
            maidens: 0,
            runs: 45,
            wickets: 1,
            economy: 5.63
          },
          {
            name: 'L. Silva',
            overs: 6.2,
            maidens: 0,
            runs: 38,
            wickets: 1,
            economy: 6.0
          }
        ]
      },
      team2: {
        name: 'Eagles CC',
        score: 0,
        wickets: 0,
        overs: 0,
        runRate: 0
      },
      matchInfo: {
        venue: 'Community Park Ground',
        league: 'Metro Cricket League - Division 2',
        toss: 'Hawks CC won the toss and elected to bat',
        date: 'June 12, 2023',
        time: '2:00 PM',
        status: 'In Progress',
        umpires: ['D. Brown', 'P. Taylor']
      },
      recentOvers: [
        { over: 35, balls: ['1', '1', '4', '0', '1', '2'] },
        { over: 34, balls: ['0', '1', 'W', '1', '0', '4'] },
        { over: 33, balls: ['6', '2', '1', '0', '1', '1'] },
        { over: 32, balls: ['0', '1', '4', '1', '0', '2'] },
        { over: 31, balls: ['1', '1', '0', '1', '1', '0'] }
      ],
      partnership: {
        runs: 48,
        balls: 42,
        players: ['J. Smith', 'R. Patel']
      },
      currentBowler: {
        name: 'L. Silva',
        overs: 6.2,
        runs: 38,
        wickets: 1,
        currentSpell: [1, 0, 4, 1, 2, 0]
      }
    },
    {
      id: 2,
      team1: {
        name: 'Lions CC',
        score: 234,
        wickets: 8,
        overs: 40,
        runRate: 5.85
      },
      team2: {
        name: 'Tigers CC',
        score: 198,
        wickets: 9,
        overs: 38.3,
        runRate: 5.14,
        status: 'Lions CC won by 36 runs'
      },
      matchInfo: {
        venue: 'Riverside Oval',
        league: 'Metro Cricket League - Division 2',
        date: 'June 11, 2023',
        status: 'Completed'
      }
    },
    {
      id: 3,
      team1: {
        name: 'Strikers CC',
        score: 0,
        wickets: 0,
        overs: 0,
        runRate: 0
      },
      team2: {
        name: 'Warriors CC',
        score: 0,
        wickets: 0,
        overs: 0,
        runRate: 0
      },
      matchInfo: {
        venue: 'Central Sports Complex',
        league: 'Metro Cricket League - Division 2',
        date: 'June 13, 2023',
        time: '1:00 PM',
        status: 'Upcoming'
      }
    }
  ])

  const [communityStats, setCommunityStats] = useState({
    topRunScorers: [
      {
        name: 'M. Ali',
        team: 'Lions CC',
        runs: 287,
        matches: 5,
        average: 57.4
      },
      {
        name: 'J. Smith',
        team: 'Hawks CC',
        runs: 265,
        matches: 5,
        average: 53.0
      },
      {
        name: 'R. Kumar',
        team: 'Tigers CC',
        runs: 234,
        matches: 5,
        average: 46.8
      }
    ],
    topWicketTakers: [
      {
        name: 'A. Khan',
        team: 'Eagles CC',
        wickets: 14,
        matches: 5,
        economy: 4.8
      },
      {
        name: 'L. Silva',
        team: 'Hawks CC',
        wickets: 12,
        matches: 5,
        economy: 5.2
      },
      {
        name: 'P. Patel',
        team: 'Lions CC',
        wickets: 11,
        matches: 5,
        economy: 5.6
      }
    ],
    recentCenturies: [
      {
        name: 'M. Ali',
        team: 'Lions CC',
        runs: 124,
        against: 'Tigers CC',
        date: 'June 5, 2023'
      },
      {
        name: 'J. Smith',
        team: 'Hawks CC',
        runs: 108,
        against: 'Warriors CC',
        date: 'May 28, 2023'
      }
    ]
  })

  const [userContribution, setUserContribution] = useState({
    matchesRecorded: 12,
    playersAdded: 8,
    lastContribution: 'Today at 2:30 PM'
  })

  const currentMatch = localMatches[selectedMatch]

  // Simulate live match updates for the first match only
  useEffect(() => {
    if (
      selectedMatch === 0 &&
      currentMatch.matchInfo.status === 'In Progress'
    ) {
      const interval = setInterval(() => {
        setLocalMatches(prevMatches => {
          const updatedMatches = [...prevMatches]
          const newScore =
            updatedMatches[0].team1.score + Math.floor(Math.random() * 2)
          const newBalls = updatedMatches[0].team1.overs + 0.1
          const fullOvers = Math.floor(newBalls)
          const balls = (newBalls - fullOvers).toFixed(1)
          const updatedOvers = fullOvers + parseInt(balls)

          updatedMatches[0].team1.score = newScore
          updatedMatches[0].team1.overs =
            updatedOvers > 40 ? 40 : parseFloat(updatedOvers.toFixed(1))
          updatedMatches[0].team1.runRate = parseFloat(
            (newScore / updatedOvers).toFixed(2)
          )

          return updatedMatches
        })
      }, 15000)

      return () => clearInterval(interval)
    }
  }, [selectedMatch, currentMatch.matchInfo.status])

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 pt-20 pb-10 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-center'>
            <div className='text-center md:text-left mb-4 md:mb-0'>
              <h1 className='text-2xl font-bold text-gray-800'>
                Local Cricket Tracker
              </h1>
              <p className='text-gray-600'>
                Community-powered cricket scoring and statistics
              </p>
            </div>
            <div className='flex items-center space-x-4'>
              <div className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>
                <span className='font-semibold'>
                  {userContribution.matchesRecorded}
                </span>{' '}
                matches recorded
              </div>
              <button className='bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition duration-150 flex items-center'>
                <svg
                  className='w-5 h-5 mr-2'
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

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Main Content */}
          <div className='lg:col-span-2'>
            {/* Match Selector */}
            <div className='bg-white rounded-xl shadow-md p-4 mb-6'>
              <h2 className='text-lg font-bold text-gray-800 mb-3'>
                Local Matches
              </h2>
              <div className='flex overflow-x-auto space-x-2 pb-2'>
                {localMatches.map((match, index) => (
                  <div
                    key={match.id}
                    className={`flex-shrink-0 w-64 p-3 rounded-lg cursor-pointer transition duration-150 ${
                      selectedMatch === index
                        ? 'bg-emerald-100 border-2 border-emerald-500'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                    onClick={() => setSelectedMatch(index)}
                  >
                    <div className='flex justify-between items-center'>
                      <div className='text-sm font-semibold'>
                        {match.team1.name} vs {match.team2.name}
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          match.matchInfo.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-800'
                            : match.matchInfo.status === 'Completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {match.matchInfo.status}
                      </span>
                    </div>
                    <div className='text-xs text-gray-600 mt-1'>
                      {match.matchInfo.venue}
                    </div>
                    <div className='text-xs text-gray-600'>
                      {match.matchInfo.date}
                    </div>
                    {match.matchInfo.status === 'In Progress' && (
                      <div className='mt-2 text-sm font-semibold'>
                        {match.team1.score}/{match.team1.wickets} (
                        {match.team1.overs} Ov)
                      </div>
                    )}
                    {match.matchInfo.status === 'Completed' && (
                      <div className='mt-2 text-sm font-semibold'>
                        {match.team2.status}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Match Dashboard */}
            <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
              <div className='flex justify-between items-center mb-6'>
                <h2 className='text-xl font-bold text-gray-800'>
                  {currentMatch.team1.name} vs {currentMatch.team2.name}
                </h2>
                <div className='flex space-x-2'>
                  <button
                    className={`px-3 py-1 rounded-lg text-sm ${
                      activeTab === 'live'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                    onClick={() => setActiveTab('live')}
                  >
                    Live
                  </button>
                  <button
                    className={`px-3 py-1 rounded-lg text-sm ${
                      activeTab === 'scorecard'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                    onClick={() => setActiveTab('scorecard')}
                  >
                    Scorecard
                  </button>
                  <button
                    className={`px-3 py-1 rounded-lg text-sm ${
                      activeTab === 'info'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                    onClick={() => setActiveTab('info')}
                  >
                    Info
                  </button>
                </div>
              </div>

              {activeTab === 'live' &&
                currentMatch.matchInfo.status === 'In Progress' && (
                  <div>
                    <div className='flex justify-between items-center bg-emerald-700 text-white p-4 rounded-t-lg'>
                      <div className='font-bold'>{currentMatch.team1.name}</div>
                      <div className='text-xl font-bold'>
                        {currentMatch.team1.score}/{currentMatch.team1.wickets}{' '}
                        <span className='text-sm font-normal'>
                          ({currentMatch.team1.overs} Ov)
                        </span>
                      </div>
                      <div>RR: {currentMatch.team1.runRate}</div>
                    </div>

                    {/* Current Batsmen */}
                    <div className='mb-6 mt-4'>
                      <h3 className='font-semibold text-gray-700 mb-3'>
                        Current Batters
                      </h3>
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {currentMatch.team1.players
                          .filter(p => p.isBatting)
                          .map((batsman, index) => (
                            <div
                              key={index}
                              className='bg-gray-50 p-4 rounded-lg'
                            >
                              <div className='flex justify-between items-center'>
                                <div className='font-semibold'>
                                  {batsman.name}
                                </div>
                                <span className='bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full'>
                                  Batting
                                </span>
                              </div>
                              <div className='mt-2 grid grid-cols-2 gap-2 text-sm'>
                                <div>
                                  Runs:{' '}
                                  <span className='font-semibold'>
                                    {batsman.runs}
                                  </span>
                                </div>
                                <div>
                                  Balls:{' '}
                                  <span className='font-semibold'>
                                    {batsman.balls}
                                  </span>
                                </div>
                                <div>
                                  4s:{' '}
                                  <span className='font-semibold'>
                                    {batsman.fours}
                                  </span>
                                </div>
                                <div>
                                  6s:{' '}
                                  <span className='font-semibold'>
                                    {batsman.sixes}
                                  </span>
                                </div>
                                <div className='col-span-2'>
                                  SR:{' '}
                                  <span className='font-semibold'>
                                    {batsman.strikeRate}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Partnership */}
                    <div className='mt-4 p-4 bg-blue-50 rounded-lg'>
                      <h3 className='font-semibold text-gray-700 mb-2'>
                        Partnership
                      </h3>
                      <div className='flex justify-between'>
                        <div>
                          <span className='font-bold'>
                            {currentMatch.partnership.runs}
                          </span>{' '}
                          runs,
                          <span className='font-bold'>
                            {' '}
                            {currentMatch.partnership.balls}
                          </span>{' '}
                          balls
                        </div>
                        <div>
                          {currentMatch.partnership.players.join(' & ')}
                        </div>
                      </div>
                    </div>

                    {/* Recent Overs */}
                    <div className='mt-6'>
                      <h3 className='font-semibold text-gray-700 mb-3'>
                        Recent Overs
                      </h3>
                      <div className='grid grid-cols-2 md:grid-cols-5 gap-3'>
                        {currentMatch.recentOvers.map((over, index) => (
                          <div
                            key={index}
                            className='bg-gray-50 p-3 rounded-lg'
                          >
                            <div className='font-bold text-center mb-2'>
                              Over {over.over}
                            </div>
                            <div className='flex flex-wrap justify-center gap-1'>
                              {over.balls.map((ball, ballIndex) => (
                                <div
                                  key={ballIndex}
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
                                  ${
                                    ball === 'W'
                                      ? 'bg-red-500 text-white'
                                      : ball === '4'
                                      ? 'bg-blue-500 text-white'
                                      : ball === '6'
                                      ? 'bg-purple-500 text-white'
                                      : 'bg-white border'
                                  }`}
                                >
                                  {ball}
                                </div>
                              ))}
                            </div>
                            <div className='text-xs text-center mt-2 text-gray-500'>
                              {over.balls.reduce((sum, ball) => {
                                if (ball === 'W') return sum + 0
                                return sum + parseInt(ball)
                              }, 0)}{' '}
                              runs
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              {activeTab === 'scorecard' &&
                currentMatch.matchInfo.status === 'In Progress' && (
                  <div>
                    {/* Simplified Scorecard for Local Cricket */}
                    <div className='mb-6'>
                      <h3 className='font-semibold text-gray-700 mt-4 mb-3'>
                        Batting
                      </h3>
                      <div className='overflow-x-auto'>
                        <table className='w-full'>
                          <thead>
                            <tr className='bg-gray-100'>
                              <th className='text-left p-2'>Batter</th>
                              <th className='p-2'>R</th>
                              <th className='p-2'>B</th>
                              <th className='p-2'>4s</th>
                              <th className='p-2'>6s</th>
                              <th className='p-2'>SR</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentMatch.team1.players.map((player, index) => (
                              <tr
                                key={index}
                                className={
                                  player.isBatting ? 'bg-amber-50' : 'border-b'
                                }
                              >
                                <td className='p-2'>
                                  {player.name}
                                  {player.isBatting && (
                                    <span className='ml-2 text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full'>
                                      batting
                                    </span>
                                  )}
                                </td>
                                <td className='p-2 text-center'>
                                  {player.runs}
                                </td>
                                <td className='p-2 text-center'>
                                  {player.balls}
                                </td>
                                <td className='p-2 text-center'>
                                  {player.fours}
                                </td>
                                <td className='p-2 text-center'>
                                  {player.sixes}
                                </td>
                                <td className='p-2 text-center'>
                                  {player.strikeRate}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div>
                      <h3 className='font-semibold text-gray-700 mt-4 mb-3'>
                        Bowling
                      </h3>
                      <div className='overflow-x-auto'>
                        <table className='w-full'>
                          <thead>
                            <tr className='bg-gray-100'>
                              <th className='text-left p-2'>Bowler</th>
                              <th className='p-2'>O</th>
                              <th className='p-2'>M</th>
                              <th className='p-2'>R</th>
                              <th className='p-2'>W</th>
                              <th className='p-2'>ER</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentMatch.team1.bowlers.map((bowler, index) => (
                              <tr key={index} className='border-b'>
                                <td className='p-2'>{bowler.name}</td>
                                <td className='p-2 text-center'>
                                  {bowler.overs}
                                </td>
                                <td className='p-2 text-center'>
                                  {bowler.maidens}
                                </td>
                                <td className='p-2 text-center'>
                                  {bowler.runs}
                                </td>
                                <td className='p-2 text-center'>
                                  {bowler.wickets}
                                </td>
                                <td className='p-2 text-center'>
                                  {bowler.economy}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

              {activeTab === 'info' && (
                <div>
                  <h3 className='font-semibold text-gray-700 mb-3'>
                    Match Information
                  </h3>
                  <div className='bg-gray-50 p-4 rounded-lg'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div>
                        <h4 className='font-medium text-gray-800 mb-2'>
                          Details
                        </h4>
                        <ul className='space-y-2 text-sm'>
                          <li className='flex'>
                            <span className='text-gray-600 w-24'>League:</span>
                            <span className='font-medium'>
                              {currentMatch.matchInfo.league}
                            </span>
                          </li>
                          <li className='flex'>
                            <span className='text-gray-600 w-24'>Venue:</span>
                            <span className='font-medium'>
                              {currentMatch.matchInfo.venue}
                            </span>
                          </li>
                          <li className='flex'>
                            <span className='text-gray-600 w-24'>Date:</span>
                            <span className='font-medium'>
                              {currentMatch.matchInfo.date}
                            </span>
                          </li>
                          {currentMatch.matchInfo.time && (
                            <li className='flex'>
                              <span className='text-gray-600 w-24'>Time:</span>
                              <span className='font-medium'>
                                {currentMatch.matchInfo.time}
                              </span>
                            </li>
                          )}
                          {currentMatch.matchInfo.toss && (
                            <li className='flex'>
                              <span className='text-gray-600 w-24'>Toss:</span>
                              <span className='font-medium'>
                                {currentMatch.matchInfo.toss}
                              </span>
                            </li>
                          )}
                          {currentMatch.matchInfo.umpires && (
                            <li className='flex'>
                              <span className='text-gray-600 w-24'>
                                Umpires:
                              </span>
                              <span className='font-medium'>
                                {currentMatch.matchInfo.umpires.join(', ')}
                              </span>
                            </li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <h4 className='font-medium text-gray-800 mb-2'>
                          Scoring
                        </h4>
                        <div className='text-sm space-y-2'>
                          <p>
                            This match is being scored live by community
                            members.
                          </p>
                          <button className='bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-md text-sm mt-2 flex items-center'>
                            <svg
                              className='w-4 h-4 mr-1'
                              fill='none'
                              stroke='currentColor'
                              viewBox='0 0 24 24'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
                              />
                            </svg>
                            Contribute to Scoring
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentMatch.matchInfo.status === 'Completed' && (
                <div className='text-center py-8'>
                  <div className='text-xl font-bold text-gray-800 mb-2'>
                    Match Completed
                  </div>
                  <div className='text-lg text-emerald-600 font-semibold mb-4'>
                    {currentMatch.team2.status}
                  </div>
                  <div className='bg-gray-50 p-4 rounded-lg max-w-md mx-auto'>
                    <div className='font-semibold'>
                      {currentMatch.team1.name}: {currentMatch.team1.score}/
                      {currentMatch.team1.wickets} ({currentMatch.team1.overs}{' '}
                      Ov)
                    </div>
                    <div className='font-semibold mt-2'>
                      {currentMatch.team2.name}: {currentMatch.team2.score}/
                      {currentMatch.team2.wickets} ({currentMatch.team2.overs}{' '}
                      Ov)
                    </div>
                  </div>
                  <button className='mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg'>
                    View Full Scorecard
                  </button>
                </div>
              )}

              {currentMatch.matchInfo.status === 'Upcoming' && (
                <div className='text-center py-8'>
                  <div className='text-xl font-bold text-gray-800 mb-2'>
                    Upcoming Match
                  </div>
                  <div className='text-lg text-gray-600 mb-4'>
                    This match is scheduled for {currentMatch.matchInfo.date}
                  </div>
                  <div className='bg-gray-50 p-4 rounded-lg max-w-md mx-auto'>
                    <div className='font-semibold'>
                      {currentMatch.team1.name} vs {currentMatch.team2.name}
                    </div>
                    <div className='text-sm text-gray-600 mt-1'>
                      {currentMatch.matchInfo.venue}
                    </div>
                    <div className='text-sm text-gray-600'>
                      {currentMatch.matchInfo.time}
                    </div>
                  </div>
                  <button className='mt-4 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center justify-center mx-auto'>
                    <svg
                      className='w-5 h-5 mr-2'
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
                    Set Reminder
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className='lg:col-span-1'>
            {/* Community Stats */}
            <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
              <h2 className='text-lg font-bold text-gray-800 mb-4'>
                Community Stats
              </h2>

              <div className='mb-6'>
                <h3 className='font-semibold text-gray-700 mb-3'>
                  Top Run Scorers
                </h3>
                <div className='space-y-3'>
                  {communityStats.topRunScorers.map((player, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between p-2 bg-gray-50 rounded-lg'
                    >
                      <div className='flex items-center'>
                        <div className='w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3'>
                          <span className='text-emerald-700 font-bold'>
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <div className='font-medium'>{player.name}</div>
                          <div className='text-xs text-gray-500'>
                            {player.team}
                          </div>
                        </div>
                      </div>
                      <div className='text-right'>
                        <div className='font-semibold'>{player.runs}</div>
                        <div className='text-xs text-gray-500'>
                          Avg: {player.average}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className='mb-6'>
                <h3 className='font-semibold text-gray-700 mb-3'>
                  Top Wicket Takers
                </h3>
                <div className='space-y-3'>
                  {communityStats.topWicketTakers.map((player, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between p-2 bg-gray-50 rounded-lg'
                    >
                      <div className='flex items-center'>
                        <div className='w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3'>
                          <span className='text-blue-700 font-bold'>
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <div className='font-medium'>{player.name}</div>
                          <div className='text-xs text-gray-500'>
                            {player.team}
                          </div>
                        </div>
                      </div>
                      <div className='text-right'>
                        <div className='font-semibold'>{player.wickets}</div>
                        <div className='text-xs text-gray-500'>
                          Econ: {player.economy}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className='font-semibold text-gray-700 mb-3'>
                  Recent Centuries
                </h3>
                <div className='space-y-3'>
                  {communityStats.recentCenturies.map((century, index) => (
                    <div key={index} className='p-3 bg-amber-50 rounded-lg'>
                      <div className='font-semibold flex items-center'>
                        <svg
                          className='w-5 h-5 text-amber-600 mr-2'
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
                        {century.runs} by {century.name}
                      </div>
                      <div className='text-sm text-gray-600 mt-1'>
                        for {century.team} vs {century.against}
                      </div>
                      <div className='text-xs text-gray-500 mt-1'>
                        {century.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Your Contribution */}
            <div className='bg-white rounded-xl shadow-md p-6'>
              <h2 className='text-lg font-bold text-gray-800 mb-4'>
                Your Contribution
              </h2>
              <div className='bg-gray-50 p-4 rounded-lg mb-4'>
                <div className='text-center mb-4'>
                  <div className='w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto'>
                    <svg
                      className='w-8 h-8 text-emerald-600'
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
                  </div>
                  <div className='mt-2 font-semibold'>
                    Community Contributor
                  </div>
                </div>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Matches Recorded:</span>
                    <span className='font-semibold'>
                      {userContribution.matchesRecorded}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Players Added:</span>
                    <span className='font-semibold'>
                      {userContribution.playersAdded}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Last Activity:</span>
                    <span className='font-semibold'>
                      {userContribution.lastContribution}
                    </span>
                  </div>
                </div>
              </div>
              <button className='w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-medium transition duration-150'>
                Add Match Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocalCricketDashboard
