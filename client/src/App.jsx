import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import AddReminder from './components/AddReminder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div>
        <Navbar />
        <AddReminder />
      </div>
    </div>
  )
}

export default App
