import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Section from './Components/Section'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Section id="general_info" placeholderText="General information..." />
      <Section id="educational_info" placeholderText="Educational Experiences..." />
      <Section id="practical_experience" placeholderText="Practical Experiences..." />
    </>
  )
}

export default App
