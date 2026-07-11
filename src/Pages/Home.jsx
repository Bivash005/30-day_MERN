import React from 'react'
import Image from '../assets/Image.png'
import '../App.css'
import ProfileCard from '../component/ProfileCard'

function Home () {
  const [count, setCount] = React.useState(0)
  const [theme, setTheme] = React.useState('light')

  const skills = ['html', 'css', 'javascript', 'reactjs']

  return (
    <div className={theme}>
      <ProfileCard
        name='sachin'
        age='22'
        skill='reactjs'
        img={Image}
        isOnline={false}
      />
      <ProfileCard
        name='bivash'
        age='23'
        skill={skills}
        img={Image}
        isOnline={true}
      />
      <div>
        <button>the count is {count}</button>
        <button onClick={() => setCount(count + 1)}>increment</button>
        <button onClick={() => setCount(count - 1)}>decrement </button>
        <button onClick={() => setCount(0)}>RESET</button>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          {theme === 'light' ? 'dark' : 'light'}

        </button>
      </div>
      <h1>the theme is now in {theme} mode</h1>
    </div>
  )
}

    export default Home
