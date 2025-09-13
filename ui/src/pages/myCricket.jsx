import { useState } from 'react'

const PlayerStats = () => {
  const [activeTab, setActiveTab] = useState('batting')
  const [timeRange, setTimeRange] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('all')

  // Sample player data
  const [playerData, setPlayerData] = useState({
    name: 'Alex Turner',
    team: 'Hawks CC',
    role: 'All-rounder',
    matches: 24,
    avatar: 'AT'
  })

  // Sample statistics data
  const [statsData, setStatsData] = useState({
    batting: {
      overall: {
        matches: 24,
        innings: 22,
        runs: 876,
        average: 43.8,
        strikeRate: 82.5,
        highest: 124,
        fifties: 5,
        centuries: 1,
        fours: 92,
        sixes: 18
      },
      byFormat: {
        t20: {
          matches: 12,
          innings: 11,
          runs: 412,
          average: 37.4,
          strikeRate: 88.2,
          highest: 78
        },
        oneDay: {
          matches: 8,
          innings: 7,
          runs: 312,
          average: 52.0,
          strikeRate: 76.8,
          highest: 124
        },
        test: {
          matches: 4,
          innings: 4,
          runs: 152,
          average: 38.0,
          strikeRate: 58.9,
          highest: 67
        }
      },
      yearly: {
        2023: {
          matches: 8,
          innings: 8,
          runs: 412,
          average: 51.5,
          strikeRate: 85.2,
          highest: 124
        },
        2022: {
          matches: 10,
          innings: 9,
          runs: 328,
          average: 36.4,
          strikeRate: 79.8,
          highest: 87
        },
        2021: {
          matches: 6,
          innings: 5,
          runs: 136,
          average: 27.2,
          strikeRate: 76.4,
          highest: 64
        }
      }
    },
    bowling: {
      overall: {
        innings: 18,
        wickets: 18,
        average: 28.6,
        economy: 5.2,
        best: '4/32',
        threeWkts: 2,
        fourWkts: 1,
        fiveWkts: 0
      },
      byFormat: {
        t20: {
          innings: 9,
          wickets: 11,
          average: 24.3,
          economy: 6.8,
          best: '3/22'
        },
        oneDay: {
          innings: 6,
          wickets: 5,
          average: 36.4,
          economy: 4.9,
          best: '2/28'
        },
        test: {
          innings: 3,
          wickets: 2,
          average: 45.0,
          economy: 3.2,
          best: '1/15'
        }
      },
      yearly: {
        2023: {
          innings: 6,
          wickets: 8,
          average: 26.5,
          economy: 5.4,
          best: '3/25'
        },
        2022: {
          innings: 8,
          wickets: 7,
          average: 32.8,
          economy: 5.1,
          best: '2/18'
        },
        2021: {
          innings: 4,
          wickets: 3,
          average: 41.2,
          economy: 4.8,
          best: '2/32'
        }
      }
    },
    fielding: {
      overall: {
        catches: 12,
        runouts: 4,
        stumpings: 0,
        totalDismissals: 16
      },
      byFormat: {
        t20: { catches: 7, runouts: 2, stumpings: 0 },
        oneDay: { catches: 4, runouts: 1, stumpings: 0 },
        test: { catches: 1, runouts: 1, stumpings: 0 }
      },
      yearly: {
        2023: { catches: 5, runouts: 2, stumpings: 0 },
        2022: { catches: 5, runouts: 1, stumpings: 0 },
        2021: { catches: 2, runouts: 1, stumpings: 0 }
      }
    }
  })

  // Get current stats based on selected filters
  const getCurrentStats = () => {
    const formatStats = statsData[activeTab].byFormat[selectedFormat] || {}
    const yearlyStats = statsData[activeTab].yearly[timeRange] || {}

    if (timeRange === 'all' && selectedFormat === 'all') {
      return statsData[activeTab].overall
    } else if (timeRange !== 'all' && selectedFormat === 'all') {
      return yearlyStats
    } else if (timeRange === 'all' && selectedFormat !== 'all') {
      return formatStats
    } else {
      // In a real app, you might have format-specific yearly data
      return { ...yearlyStats, ...formatStats }
    }
  }

  const currentStats = getCurrentStats()

  return (
    <div className='min-h-screen bg-gray-50 pt-20 pb-10 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <div className='flex flex-col md:flex-row items-center justify-between'>
            <div className='flex items-center mb-4 md:mb-0'>
              <div className='w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mr-4'>
                <span className='text-2xl font-bold text-emerald-700'>
                  {playerData.avatar}
                </span>
              </div>
              <div>
                <h1 className='text-2xl font-bold text-gray-800'>
                  {playerData.name}
                </h1>
                <p className='text-gray-600'>
                  {playerData.role} • {playerData.team}
                </p>
              </div>
            </div>
            <div className='flex items-center space-x-4'>
              <div className='bg-gray-100 p-3 rounded-lg text-center'>
                <div className='text-lg font-bold text-emerald-700'>
                  {playerData.matches}
                </div>
                <div className='text-xs text-gray-600'>Matches</div>
              </div>
              {/* <button className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium'>
                Download Stats
              </button> */}
            </div>
          </div>
        </div>

        {/* Stats Navigation */}
        <div className='bg-white rounded-xl shadow-md p-4 mb-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0'>
            <div className='flex overflow-x-auto space-x-2'>
              <button
                className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                  activeTab === 'batting'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveTab('batting')}
              >
                Batting
              </button>
              <button
                className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                  activeTab === 'bowling'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveTab('bowling')}
              >
                Bowling
              </button>
              <button
                className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                  activeTab === 'fielding'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
                onClick={() => setActiveTab('fielding')}
              >
                Fielding
              </button>
            </div>

            <div className='flex space-x-2'>
              <select
                value={timeRange}
                onChange={e => setTimeRange(e.target.value)}
                className='bg-gray-100 border-0 rounded-lg px-3 py-2 text-sm'
              >
                <option value='all'>All Time</option>
                <option value='2023'>2023</option>
                <option value='2022'>2022</option>
                <option value='2021'>2021</option>
              </select>

              <select
                value={selectedFormat}
                onChange={e => setSelectedFormat(e.target.value)}
                className='bg-gray-100 border-0 rounded-lg px-3 py-2 text-sm'
              >
                <option value='all'>All Formats</option>
                <option value='t20'>T20</option>
                <option value='oneDay'>One Day</option>
                <option value='test'>Test</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-6'>
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Statistics
            {timeRange !== 'all' && ` (${timeRange})`}
            {selectedFormat !== 'all' && ` • ${selectedFormat.toUpperCase()}`}
          </h2>

          {activeTab === 'batting' && (
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
              <div className='bg-emerald-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-emerald-700'>
                  {currentStats.runs || 0}
                </div>
                <div className='text-sm text-emerald-600'>Runs</div>
              </div>
              <div className='bg-blue-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-blue-700'>
                  {currentStats.average || 0}
                </div>
                <div className='text-sm text-blue-600'>Average</div>
              </div>
              <div className='bg-amber-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-amber-700'>
                  {currentStats.strikeRate || 0}
                </div>
                <div className='text-sm text-amber-600'>Strike Rate</div>
              </div>
              <div className='bg-purple-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-purple-700'>
                  {currentStats.highest || 0}
                </div>
                <div className='text-sm text-purple-600'>Highest Score</div>
              </div>
            </div>
          )}

          {activeTab === 'bowling' && (
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
              <div className='bg-emerald-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-emerald-700'>
                  {currentStats.wickets || 0}
                </div>
                <div className='text-sm text-emerald-600'>Wickets</div>
              </div>
              <div className='bg-blue-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-blue-700'>
                  {currentStats.average || 0}
                </div>
                <div className='text-sm text-blue-600'>Average</div>
              </div>
              <div className='bg-amber-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-amber-700'>
                  {currentStats.economy || 0}
                </div>
                <div className='text-sm text-amber-600'>Economy</div>
              </div>
              <div className='bg-purple-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-purple-700'>
                  {currentStats.best || '0/0'}
                </div>
                <div className='text-sm text-purple-600'>Best Bowling</div>
              </div>
            </div>
          )}

          {activeTab === 'fielding' && (
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
              <div className='bg-emerald-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-emerald-700'>
                  {currentStats.catches || 0}
                </div>
                <div className='text-sm text-emerald-600'>Catches</div>
              </div>
              <div className='bg-blue-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-blue-700'>
                  {currentStats.runouts || 0}
                </div>
                <div className='text-sm text-blue-600'>Run Outs</div>
              </div>
              <div className='bg-amber-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-amber-700'>
                  {currentStats.stumpings || 0}
                </div>
                <div className='text-sm text-amber-600'>Stumpings</div>
              </div>
              <div className='bg-purple-50 p-4 rounded-lg text-center'>
                <div className='text-3xl font-bold text-purple-700'>
                  {currentStats.totalDismissals || 0}
                </div>
                <div className='text-sm text-purple-600'>Total Dismissals</div>
              </div>
            </div>
          )}

          {/* Detailed Stats Table */}
          <div className='overflow-x-auto'>
            <h3 className='text-lg font-semibold text-gray-800 mb-4'>
              Detailed Statistics
            </h3>
            <table className='w-full'>
              <thead>
                <tr className='bg-gray-100'>
                  {activeTab === 'batting' && (
                    <>
                      <th className='text-left p-3'>Matches</th>
                      <th className='text-left p-3'>Innings</th>
                      <th className='text-left p-3'>Runs</th>
                      <th className='text-left p-3'>Average</th>
                      <th className='text-left p-3'>Strike Rate</th>
                      <th className='text-left p-3'>Highest</th>
                      <th className='text-left p-3'>50s/100s</th>
                    </>
                  )}
                  {activeTab === 'bowling' && (
                    <>
                      <th className='text-left p-3'>Innings</th>
                      <th className='text-left p-3'>Wickets</th>
                      <th className='text-left p-3'>Average</th>
                      <th className='text-left p-3'>Economy</th>
                      <th className='text-left p-3'>Best</th>
                      <th className='text-left p-3'>3W/4W/5W</th>
                    </>
                  )}
                  {activeTab === 'fielding' && (
                    <>
                      <th className='text-left p-3'>Matches</th>
                      <th className='text-left p-3'>Catches</th>
                      <th className='text-left p-3'>Run Outs</th>
                      <th className='text-left p-3'>Stumpings</th>
                      <th className='text-left p-3'>Total Dismissals</th>
                      <th className='text-left p-3'>Dismissals/Match</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-gray-200'>
                  {activeTab === 'batting' && (
                    <>
                      <td className='p-3'>{currentStats.matches || 0}</td>
                      <td className='p-3'>{currentStats.innings || 0}</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.runs || 0}
                      </td>
                      <td className='p-3'>{currentStats.average || 0}</td>
                      <td className='p-3'>{currentStats.strikeRate || 0}</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.highest || 0}
                      </td>
                      <td className='p-3'>
                        {currentStats.fifties || 0}/
                        {currentStats.centuries || 0}
                      </td>
                    </>
                  )}
                  {activeTab === 'bowling' && (
                    <>
                      <td className='p-3'>{currentStats.innings || 0}</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.wickets || 0}
                      </td>
                      <td className='p-3'>{currentStats.average || 0}</td>
                      <td className='p-3'>{currentStats.economy || 0}</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.best || '0/0'}
                      </td>
                      <td className='p-3'>
                        {currentStats.threeWkts || 0}/
                        {currentStats.fourWkts || 0}/
                        {currentStats.fiveWkts || 0}
                      </td>
                    </>
                  )}
                  {activeTab === 'fielding' && (
                    <>
                      <td className='p-3'>
                        {currentStats.matches || playerData.matches}
                      </td>
                      <td className='p-3'>{currentStats.catches || 0}</td>
                      <td className='p-3'>{currentStats.runouts || 0}</td>
                      <td className='p-3'>{currentStats.stumpings || 0}</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.totalDismissals || 0}
                      </td>
                      <td className='p-3'>
                        {currentStats.totalDismissals
                          ? (
                              currentStats.totalDismissals /
                              (currentStats.matches || playerData.matches)
                            ).toFixed(2)
                          : 0}
                      </td>
                    </>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Charts */}
        <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-6'>
            Performance Trends
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='bg-gray-100 h-64 rounded-lg flex items-center justify-center'>
              <p className='text-gray-500'>
                {activeTab === 'batting' &&
                  'Runs scored per match chart will be displayed here'}
                {activeTab === 'bowling' &&
                  'Wickets taken per match chart will be displayed here'}
                {activeTab === 'fielding' &&
                  'Dismissals per match chart will be displayed here'}
              </p>
            </div>

            <div className='bg-gray-100 h-64 rounded-lg flex items-center justify-center'>
              <p className='text-gray-500'>
                {activeTab === 'batting' &&
                  'Average progression chart will be displayed here'}
                {activeTab === 'bowling' &&
                  'Economy rate chart will be displayed here'}
                {activeTab === 'fielding' &&
                  'Catch efficiency chart will be displayed here'}
              </p>
            </div>
          </div>
        </div>

        {/* Comparison with Team Averages */}
        <div className='bg-white rounded-xl shadow-md p-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-6'>
            Comparison with Team Averages
          </h2>

          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead>
                <tr className='bg-gray-100'>
                  <th className='text-left p-3'>Statistic</th>
                  <th className='text-left p-3'>Your Performance</th>
                  <th className='text-left p-3'>Team Average</th>
                  <th className='text-left p-3'>Difference</th>
                </tr>
              </thead>
              <tbody>
                {activeTab === 'batting' && (
                  <>
                    <tr className='border-b border-gray-200'>
                      <td className='p-3'>Batting Average</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.average || 0}
                      </td>
                      <td className='p-3'>32.4</td>
                      <td className='p-3 text-emerald-600'>
                        +{(currentStats.average || 0) - 32.4}
                      </td>
                    </tr>
                    <tr className='border-b border-gray-200'>
                      <td className='p-3'>Strike Rate</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.strikeRate || 0}
                      </td>
                      <td className='p-3'>76.8</td>
                      <td className='p-3 text-emerald-600'>
                        +{(currentStats.strikeRate || 0) - 76.8}
                      </td>
                    </tr>
                    <tr>
                      <td className='p-3'>Runs per Match</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.matches
                          ? (currentStats.runs / currentStats.matches).toFixed(
                              1
                            )
                          : 0}
                      </td>
                      <td className='p-3'>24.3</td>
                      <td className='p-3 text-emerald-600'>
                        +
                        {(currentStats.matches
                          ? currentStats.runs / currentStats.matches
                          : 0) - 24.3}
                      </td>
                    </tr>
                  </>
                )}
                {activeTab === 'bowling' && (
                  <>
                    <tr className='border-b'>
                      <td className='p-3'>Bowling Average</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.average || 0}
                      </td>
                      <td className='p-3'>34.2</td>
                      <td className='p-3 text-emerald-600'>
                        +{34.2 - (currentStats.average || 0)}
                      </td>
                    </tr>
                    <tr className='border-b'>
                      <td className='p-3'>Economy Rate</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.economy || 0}
                      </td>
                      <td className='p-3'>5.8</td>
                      <td className='p-3 text-emerald-600'>
                        +{5.8 - (currentStats.economy || 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className='p-3'>Wickets per Match</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.innings
                          ? (
                              currentStats.wickets / currentStats.innings
                            ).toFixed(1)
                          : 0}
                      </td>
                      <td className='p-3'>0.8</td>
                      <td className='p-3 text-emerald-600'>
                        +
                        {(currentStats.innings
                          ? currentStats.wickets / currentStats.innings
                          : 0) - 0.8}
                      </td>
                    </tr>
                  </>
                )}
                {activeTab === 'fielding' && (
                  <>
                    <tr className='border-b'>
                      <td className='p-3'>Catches per Match</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.matches
                          ? (
                              currentStats.catches / currentStats.matches
                            ).toFixed(2)
                          : 0}
                      </td>
                      <td className='p-3'>0.42</td>
                      <td className='p-3 text-emerald-600'>
                        +
                        {(currentStats.matches
                          ? currentStats.catches / currentStats.matches
                          : 0) - 0.42}
                      </td>
                    </tr>
                    <tr className='border-b'>
                      <td className='p-3'>Dismissals per Match</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.matches
                          ? (
                              currentStats.totalDismissals /
                              currentStats.matches
                            ).toFixed(2)
                          : 0}
                      </td>
                      <td className='p-3'>0.58</td>
                      <td className='p-3 text-emerald-600'>
                        +
                        {(currentStats.matches
                          ? currentStats.totalDismissals / currentStats.matches
                          : 0) - 0.58}
                      </td>
                    </tr>
                    <tr>
                      <td className='p-3'>Run Outs</td>
                      <td className='p-3 font-semibold'>
                        {currentStats.runouts || 0}
                      </td>
                      <td className='p-3'>2.3</td>
                      <td className='p-3 text-emerald-600'>
                        +{(currentStats.runouts || 0) - 2.3}
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayerStats
