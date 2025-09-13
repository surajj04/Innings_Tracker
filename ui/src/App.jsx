// App.jsx
import { Routes, Route } from 'react-router-dom'
import LocalCricketDashboard from './pages/dashboard'
import Navbar from './components/navbar'
import Home from './pages/home'
import MyCricket from './pages/myCricket'
import MyMatches from './pages/myMatches'
import MyTournaments from './pages/myTournaments'
import MyTeams from './pages/myTeams'
import MatchDetails from './components/matchDetail'

function App () {
  return (
    <div>
      {/* Navigation */}
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/my-cricket' element={<MyCricket />} />
        <Route path='/my-matches' element={<MyMatches />} />
        <Route path='/my-tournaments' element={<MyTournaments />} />
        <Route path='/my-teams' element={<MyTeams />} />
        <Route path='/match-details' element={<MatchDetails />} />
      </Routes>
    </div>
  )
}

export default App
