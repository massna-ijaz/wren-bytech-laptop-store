import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="page-container home-bg">
      <h1>Welcome to Wren byTech</h1>
      <p>Your one-stop shop for the best machines.</p>
      <Link to="/products">
        <button className="btn">Shop Now</button>
      </Link>
    </div>
  )
}

export default Home
