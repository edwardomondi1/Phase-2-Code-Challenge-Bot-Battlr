import { useState, useEffect } from 'react'
import BotCollection from './components/BotCollection'
import YourBotArmy from './components/YourBotArmy'
import BotSpecs from './components/BotSpecs'
import SortBar from './components/SortBar'
import './App.css'

function App() {
  const [bots, setBots] = useState([])
  const [army, setArmy] = useState([])
  const [selectedBot, setSelectedBot] = useState(null)
  const [filters, setFilters] = useState([])
  const [sortBy, setSortBy] = useState('')

  useEffect(() => {
    fetch('http://localhost:8001/bots')
      .then(res => res.json())
      .then(data => setBots(data))
  }, [])

  const enlistBot = (bot) => {
    if (!army.find(b => b.id === bot.id) && !army.find(b => b.bot_class === bot.bot_class)) {
      setArmy([...army, bot])
    }
  }

  const releaseBot = (bot) => {
    setArmy(army.filter(b => b.id !== bot.id))
  }

  const dischargeBot = (id) => {
    fetch(`http://localhost:8001/bots/${id}`, {
      method: 'DELETE'
    })
    .then(() => {
      setArmy(army.filter(b => b.id !== id))
      setBots(bots.filter(b => b.id !== id))
    })
  }

  const showBotSpecs = (bot) => {
    setSelectedBot(bot)
  }

  const backToCollection = () => {
    setSelectedBot(null)
  }

  const handleSort = (sortValue) => {
    setSortBy(sortValue)
  }

  const toggleFilter = (botClass) => {
    setFilters(prevFilters =>
      prevFilters.includes(botClass)
        ? prevFilters.filter(f => f !== botClass)
        : [...prevFilters, botClass]
    )
  }

  return (
    <div className="App">
      <h1>Bot Battlr</h1>
      <div className="filters">
        <h3>Filter by Class:</h3>
        {["Support", "Medic", "Assault", "Defender", "Captain", "Witch"].map(cls => (
          <label key={cls}>
            <input
              type="checkbox"
              checked={filters.includes(cls)}
              onChange={() => toggleFilter(cls)}
            />
            {cls}
          </label>
        ))}
      </div>
      <SortBar onSort={handleSort} />
      <YourBotArmy army={army} onRelease={releaseBot} onDischarge={dischargeBot} />
      {selectedBot ? (
        <BotSpecs bot={selectedBot} onBack={backToCollection} onEnlist={enlistBot} />
      ) : (
        <BotCollection bots={bots} onEnlist={enlistBot} onShowSpecs={showBotSpecs} filters={filters} sortBy={sortBy} />
      )}
    </div>
  )
}

export default App
