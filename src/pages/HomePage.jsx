import React from 'react'
import Card from '../components/Card/Card'
import "./HomePge.css"

function HomePage() {
  return (
     <>
      <div className="hero">
        <h1>Welcome to My Book App</h1>
        <p>
          Discover inspiring quotes and books. A simple place to explore ideas
          and creativity.
        </p>
      </div>
       <Card/>
     </>
  )
}

export default HomePage
