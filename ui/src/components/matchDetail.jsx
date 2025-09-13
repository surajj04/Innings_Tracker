import React, { useState } from 'react'

const MatchDetails = () => {
  const [activeTab, setActiveTab] = useState('scorecard')

  // Sample match data
  const matchData = {
    basicInfo: {
      matchTitle: 'Metro Premier League - Round 5',
      team1: 'Hawks CC',
      team2: 'Eagles CC',
      venue: 'Community Park Ground',
      date: 'June 12, 2023',
      time: '2:00 PM',
      toss: 'Hawks CC won the toss and elected to bat',
      status: 'Completed',
      result: 'Hawks CC won by 42 runs',
      umpires: ['D. Brown', 'P. Taylor'],
      scorer: 'M. Johnson'
    },
    team1: {
      name: 'Hawks CC',
      score: '187/6',
      overs: '35.2',
      runRate: '5.29',
      innings: [
        {
          player: 'J. Smith',
          status: 'c Kumar b Khan',
          runs: 68,
          balls: 72,
          fours: 7,
          sixes: 1,
          strikeRate: 94.44
        },
        {
          player: 'R. Patel',
          status: 'not out',
          runs: 42,
          balls: 51,
          fours: 4,
          sixes: 0,
          strikeRate: 82.35
        },
        {
          player: 'T. Williams',
          status: 'b Silva',
          runs: 35,
          balls: 40,
          fours: 3,
          sixes: 1,
          strikeRate: 87.5
        },
        {
          player: 'A. Sharma',
          status: 'run out',
          runs: 12,
          balls: 18,
          fours: 1,
          sixes: 0,
          strikeRate: 66.67
        },
        {
          player: 'M. Khan',
          status: 'lbw b Fernando',
          runs: 8,
          balls: 12,
          fours: 0,
          sixes: 0,
          strikeRate: 66.67
        },
        {
          player: 'L. Silva',
          status: 'c Fernando b Kumar',
          runs: 15,
          balls: 10,
          fours: 1,
          sixes: 1,
          strikeRate: 150.0
        },
        {
          player: 'P. Kumar',
          status: 'not out',
          runs: 4,
          balls: 3,
          fours: 0,
          sixes: 0,
          strikeRate: 133.33
        }
      ],
      bowling: [
        {
          bowler: 'M. Khan',
          overs: '7',
          maidens: '1',
          runs: '32',
          wickets: '2',
          economy: '4.57'
        },
        {
          bowler: 'A. Fernando',
          overs: '8',
          maidens: '0',
          runs: '45',
          wickets: '1',
          economy: '5.63'
        },
        {
          bowler: 'L. Silva',
          overs: '6.2',
          maidens: '0',
          runs: '38',
          wickets: '1',
          economy: '6.00'
        },
        {
          bowler: 'R. Kumar',
          overs: '7',
          maidens: '0',
          runs: '42',
          wickets: '1',
          economy: '6.00'
        },
        {
          bowler: 'S. Patel',
          overs: '5',
          maidens: '0',
          runs: '25',
          wickets: '0',
          economy: '5.00'
        },
        {
          bowler: 'T. Ahmed',
          overs: '2',
          maidens: '0',
          runs: '12',
          wickets: '0',
          economy: '6.00'
        }
      ],
      extras: {
        total: 13,
        byes: 2,
        legByes: 3,
        wides: 5,
        noBalls: 3
      }
    },
    team2: {
      name: 'Eagles CC',
      score: '145/9',
      overs: '35.0',
      runRate: '4.14',
      innings: [
        {
          player: 'R. Sharma',
          status: 'b Khan',
          runs: 28,
          balls: 35,
          fours: 3,
          sixes: 0,
          strikeRate: 80.0
        },
        {
          player: 'S. Patel',
          status: 'c Smith b Silva',
          runs: 18,
          balls: 25,
          fours: 2,
          sixes: 0,
          strikeRate: 72.0
        },
        {
          player: 'A. Kumar',
          status: 'run out',
          runs: 42,
          balls: 58,
          fours: 4,
          sixes: 0,
          strikeRate: 72.41
        },
        {
          player: 'M. Fernando',
          status: 'lbw b Williams',
          runs: 12,
          balls: 20,
          fours: 1,
          sixes: 0,
          strikeRate: 60.0
        },
        {
          player: 'T. Ahmed',
          status: 'c Patel b Sharma',
          runs: 8,
          balls: 15,
          fours: 0,
          sixes: 0,
          strikeRate: 53.33
        },
        {
          player: 'L. Johnson',
          status: 'b Khan',
          runs: 15,
          balls: 18,
          fours: 1,
          sixes: 1,
          strikeRate: 83.33
        },
        {
          player: 'P. Silva',
          status: 'not out',
          runs: 10,
          balls: 16,
          fours: 0,
          sixes: 0,
          strikeRate: 62.5
        },
        {
          player: 'R. Khan',
          status: 'c Kumar b Williams',
          runs: 4,
          balls: 8,
          fours: 0,
          sixes: 0,
          strikeRate: 50.0
        },
        {
          player: 'S. Kumar',
          status: 'b Sharma',
          runs: 0,
          balls: 2,
          fours: 0,
          sixes: 0,
          strikeRate: 0.0
        },
        {
          player: 'A. Gupta',
          status: 'not out',
          runs: 2,
          balls: 6,
          fours: 0,
          sixes: 0,
          strikeRate: 33.33
        }
      ],
      bowling: [
        {
          bowler: 'M. Khan',
          overs: '7',
          maidens: '1',
          runs: '28',
          wickets: '2',
          economy: '4.00'
        },
        {
          bowler: 'A. Sharma',
          overs: '8',
          maidens: '0',
          runs: '35',
          wickets: '2',
          economy: '4.38'
        },
        {
          bowler: 'T. Williams',
          overs: '7',
          maidens: '1',
          runs: '25',
          wickets: '2',
          economy: '3.57'
        },
        {
          bowler: 'L. Silva',
          overs: '6',
          maidens: '0',
          runs: '30',
          wickets: '1',
          economy: '5.00'
        },
        {
          bowler: 'P. Kumar',
          overs: '5',
          maidens: '0',
          runs: '20',
          wickets: '1',
          economy: '4.00'
        },
        {
          bowler: 'J. Smith',
          overs: '2',
          maidens: '0',
          runs: '12',
          wickets: '0',
          economy: '6.00'
        }
      ],
      extras: {
        total: 11,
        byes: 1,
        legByes: 2,
        wides: 6,
        noBalls: 2
      }
    },
    partnerships: [
      {
        wickets: '1st',
        runs: 45,
        balls: 52,
        players: ['J. Smith', 'R. Patel']
      },
      {
        wickets: '2nd',
        runs: 68,
        balls: 62,
        players: ['J. Smith', 'T. Williams']
      },
      {
        wickets: '3rd',
        runs: 32,
        balls: 40,
        players: ['R. Patel', 'A. Sharma']
      },
      {
        wickets: '4th',
        runs: 18,
        balls: 24,
        players: ['R. Patel', 'M. Khan']
      },
      {
        wickets: '5th',
        runs: 12,
        balls: 10,
        players: ['R. Patel', 'L. Silva']
      },
      {
        wickets: '6th',
        runs: 12,
        balls: 8,
        players: ['R. Patel', 'P. Kumar']
      }
    ],
    fallOfWickets: {
      team1: [
        { wicket: 1, score: '45/1', batsman: 'J. Smith', overs: '8.4' },
        { wicket: 2, score: '113/2', batsman: 'T. Williams', overs: '19.2' },
        { wicket: 3, score: '145/3', batsman: 'A. Sharma', overs: '26.1' },
        { wicket: 4, score: '163/4', batsman: 'M. Khan', overs: '29.3' },
        { wicket: 5, score: '175/5', batsman: 'L. Silva', overs: '33.5' },
        { wicket: 6, score: '187/6', batsman: 'P. Kumar', overs: '35.2' }
      ],
      team2: [
        { wicket: 1, score: '32/1', batsman: 'S. Patel', overs: '7.1' },
        { wicket: 2, score: '60/2', batsman: 'R. Sharma', overs: '13.3' },
        { wicket: 3, score: '82/3', batsman: 'M. Fernando', overs: '18.5' },
        { wicket: 4, score: '95/4', batsman: 'T. Ahmed', overs: '22.2' },
        { wicket: 5, score: '115/5', batsman: 'A. Kumar', overs: '26.4' },
        { wicket: 6, score: '125/6', batsman: 'L. Johnson', overs: '29.1' },
        { wicket: 7, score: '132/7', batsman: 'R. Khan', overs: '31.3' },
        { wicket: 8, score: '133/8', batsman: 'S. Kumar', overs: '32.1' },
        { wicket: 9, score: '140/9', batsman: 'P. Silva', overs: '33.5' }
      ]
    },
    currentOver: ['1', '4', '0', 'W', '1', '2'],
    matchHighlights: [
      'J. Smith scored 68 runs from 72 balls',
      'A. Kumar took 2 wickets for Eagles CC',
      'Partnership of 68 runs between Smith and Williams',
      'Hawks CC scored 57 runs in the last 5 overs'
    ]
  }

  return (
    <div className='py-20 min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-8 px-4'>
      <div className='max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden'>
        {/* Match Header */}
        <div className='bg-gradient-to-r from-green-800 to-green-600 text-white p-6'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
            <div>
              <h1 className='text-2xl font-bold'>
                {matchData.basicInfo.matchTitle}
              </h1>
              <p className='text-green-100 mt-1'>
                {matchData.basicInfo.venue} • {matchData.basicInfo.date}
              </p>
            </div>
            <div className='mt-4 md:mt-0 bg-green-900 px-4 py-2 rounded-lg'>
              <p className='font-semibold'>{matchData.basicInfo.result}</p>
            </div>
          </div>

          <div className='flex flex-col md:flex-row justify-between items-center mt-6'>
            <div className='text-center'>
              <h2 className='text-xl font-bold'>{matchData.team1.name}</h2>
              <p className='text-3xl font-bold mt-2'>{matchData.team1.score}</p>
              <p className='text-green-200'>({matchData.team1.overs} overs)</p>
            </div>

            <div className='my-4 text-xl font-bold'>VS</div>

            <div className='text-center'>
              <h2 className='text-xl font-bold'>{matchData.team2.name}</h2>
              <p className='text-3xl font-bold mt-2'>{matchData.team2.score}</p>
              <p className='text-green-200'>({matchData.team2.overs} overs)</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className='flex border-b'>
          <button
            className={`px-6 py-4 font-medium ${
              activeTab === 'scorecard'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('scorecard')}
          >
            Scorecard
          </button>
          <button
            className={`px-6 py-4 font-medium ${
              activeTab === 'partnerships'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('partnerships')}
          >
            Partnerships
          </button>
          <button
            className={`px-6 py-4 font-medium ${
              activeTab === 'fallofwickets'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('fallofwickets')}
          >
            Fall of Wickets
          </button>
          <button
            className={`px-6 py-4 font-medium ${
              activeTab === 'highlights'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('highlights')}
          >
            Highlights
          </button>
        </div>

        {/* Tab Content */}
        <div className='p-6'>
          {activeTab === 'scorecard' && (
            <div>
              {/* Team 1 Batting */}
              <div className='mb-8'>
                <h3 className='text-xl font-bold text-gray-800 mb-4'>
                  {matchData.team1.name} Batting
                </h3>
                <div className='overflow-x-auto'>
                  <table className='min-w-full divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                      <tr>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Batter
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Status
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          R
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          B
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          4s
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          6s
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          SR
                        </th>
                      </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                      {matchData.team1.innings.map((batsman, index) => (
                        <tr key={index}>
                          <td className='px-4 py-3 whitespace-nowrap font-medium'>
                            {batsman.player}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap text-gray-600'>
                            {batsman.status}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.runs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.balls}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.fours}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.sixes}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.strikeRate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className='mt-4'>
                  <h4 className='font-medium text-gray-700'>
                    Extras: {matchData.team1.extras.total} (b{' '}
                    {matchData.team1.extras.byes}, lb{' '}
                    {matchData.team1.extras.legByes}, w{' '}
                    {matchData.team1.extras.wides}, nb{' '}
                    {matchData.team1.extras.noBalls})
                  </h4>
                </div>
              </div>

              {/* Team 2 Bowling */}
              <div className='mb-8'>
                <h3 className='text-xl font-bold text-gray-800 mb-4'>
                  {matchData.team2.name} Bowling
                </h3>
                <div className='overflow-x-auto'>
                  <table className='min-w-full divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                      <tr>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Bowler
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          O
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          M
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          R
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          W
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          ER
                        </th>
                      </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                      {matchData.team2.bowling.map((bowler, index) => (
                        <tr key={index}>
                          <td className='px-4 py-3 whitespace-nowrap font-medium'>
                            {bowler.bowler}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.overs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.maidens}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.runs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.wickets}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.economy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Team 2 Batting */}
              <div className='mb-8'>
                <h3 className='text-xl font-bold text-gray-800 mb-4'>
                  {matchData.team2.name} Batting
                </h3>
                <div className='overflow-x-auto'>
                  <table className='min-w-full divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                      <tr>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Batter
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Status
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          R
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          B
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          4s
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          6s
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          SR
                        </th>
                      </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                      {matchData.team2.innings.map((batsman, index) => (
                        <tr key={index}>
                          <td className='px-4 py-3 whitespace-nowrap font-medium'>
                            {batsman.player}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap text-gray-600'>
                            {batsman.status}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.runs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.balls}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.fours}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.sixes}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {batsman.strikeRate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className='mt-4'>
                  <h4 className='font-medium text-gray-700'>
                    Extras: {matchData.team2.extras.total} (b{' '}
                    {matchData.team2.extras.byes}, lb{' '}
                    {matchData.team2.extras.legByes}, w{' '}
                    {matchData.team2.extras.wides}, nb{' '}
                    {matchData.team2.extras.noBalls})
                  </h4>
                </div>
              </div>

              {/* Team 1 Bowling */}
              <div>
                <h3 className='text-xl font-bold text-gray-800 mb-4'>
                  {matchData.team1.name} Bowling
                </h3>
                <div className='overflow-x-auto'>
                  <table className='min-w-full divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                      <tr>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          Bowler
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          O
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          M
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          R
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          W
                        </th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                          ER
                        </th>
                      </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                      {matchData.team1.bowling.map((bowler, index) => (
                        <tr key={index}>
                          <td className='px-4 py-3 whitespace-nowrap font-medium'>
                            {bowler.bowler}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.overs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.maidens}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.runs}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
                            {bowler.wickets}
                          </td>
                          <td className='px-4 py-3 whitespace-nowrap'>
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

          {activeTab === 'partnerships' && (
            <div>
              <h3 className='text-xl font-bold text-gray-800 mb-4'>
                Partnerships
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {matchData.partnerships.map((partner, index) => (
                  <div key={index} className='bg-gray-50 p-4 rounded-lg'>
                    <h4 className='font-bold text-lg'>
                      {partner.wickets} Wicket
                    </h4>
                    <div className='mt-2'>
                      <p className='text-gray-700'>
                        <span className='font-medium'>Runs:</span>{' '}
                        {partner.runs}
                      </p>
                      <p className='text-gray-700'>
                        <span className='font-medium'>Balls:</span>{' '}
                        {partner.balls}
                      </p>
                      <p className='text-gray-700'>
                        <span className='font-medium'>Partners:</span>{' '}
                        {partner.players.join(' & ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'fallofwickets' && (
            <div>
              <h3 className='text-xl font-bold text-gray-800 mb-4'>
                Fall of Wickets
              </h3>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div>
                  <h4 className='font-bold text-lg mb-3'>
                    {matchData.team1.name}
                  </h4>
                  <div className='bg-gray-50 p-4 rounded-lg'>
                    {matchData.fallOfWickets.team1.map((wicket, index) => (
                      <div key={index} className='mb-2 last:mb-0'>
                        <span className='font-medium'>{wicket.wicket}. </span>
                        <span>
                          {wicket.score} - {wicket.batsman}
                        </span>
                        <span className='text-gray-600 text-sm ml-2'>
                          ({wicket.overs})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className='font-bold text-lg mb-3'>
                    {matchData.team2.name}
                  </h4>
                  <div className='bg-gray-50 p-4 rounded-lg'>
                    {matchData.fallOfWickets.team2.map((wicket, index) => (
                      <div key={index} className='mb-2 last:mb-0'>
                        <span className='font-medium'>{wicket.wicket}. </span>
                        <span>
                          {wicket.score} - {wicket.batsman}
                        </span>
                        <span className='text-gray-600 text-sm ml-2'>
                          ({wicket.overs})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'highlights' && (
            <div>
              <h3 className='text-xl font-bold text-gray-800 mb-4'>
                Match Highlights
              </h3>
              <ul className='bg-gray-50 p-4 rounded-lg'>
                {matchData.matchHighlights.map((highlight, index) => (
                  <li key={index} className='mb-2 flex items-start'>
                    <span className='text-green-600 mr-2'>•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className='mt-6'>
                <h4 className='font-bold text-lg mb-3'>Match Information</h4>
                <div className='bg-gray-50 p-4 rounded-lg'>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div>
                      <p>
                        <span className='font-medium'>Toss:</span>{' '}
                        {matchData.basicInfo.toss}
                      </p>
                      <p>
                        <span className='font-medium'>Umpires:</span>{' '}
                        {matchData.basicInfo.umpires.join(', ')}
                      </p>
                    </div>
                    <div>
                      <p>
                        <span className='font-medium'>Scorer:</span>{' '}
                        {matchData.basicInfo.scorer}
                      </p>
                      <p>
                        <span className='font-medium'>Date:</span>{' '}
                        {matchData.basicInfo.date}, {matchData.basicInfo.time}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MatchDetails
