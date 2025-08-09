
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(()=>{
    const savedtheme = localStorage.getItem('darkmode')
    return savedtheme === 'true'
  }) 

  useEffect(() => {
    localStorage.setItem('darkmode', isDarkMode)
  }, [isDarkMode])
  

  const toggleTheme = () => setIsDarkMode(value => !value)

  return (
    <>
      {/* Pass toggleTheme and isDarkMode to Navbar */}
      <Navbar className='flex flex-col min-h-screen' toggleTheme={toggleTheme} isDarkMode={isDarkMode} />

      {/* Ternary class in Manager's parent container */}
      <div className={
        isDarkMode
          ? "bg-gray-900 text-white transition-all "
          : " bg-green-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0)) transition-all "
      }>
        <Manager />
      </div>

      <Footer />
    </>
  )
}

export default App

