import './Home.scss';
const Home = () => {
  return (
    <div className='home'>
    <nav>
      <span id="logo">
        YOUR LOGO
      </span>
      
      <ul id="links">
        <li>Home</li>
        <li>About</li>
        <li>Product</li>
        <li>Services</li>
        <li>Login</li>
      </ul>

      <button id="btn">Sign Up</button>

    </nav>
    <div className="content">
      <h3>3D Glassmorphism</h3>
      <h1 className='title'>Landing Page</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum hic consequatur neque perspiciatis rerum eaque velit aliquam beatae sint. Deserunt totam non architecto amet assumenda. Eius vel, cum consequatur adipisci deserunt nulla odit repellendus?</p>
      <button id="mainBtn">
        Click Here
      </button>
    </div>
    
    </div>
  )
}

export default Home