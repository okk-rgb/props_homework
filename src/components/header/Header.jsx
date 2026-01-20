import './Header.css'

const Header = ({logo, nav, btn}) => {
  return (
    <div className='container'>
      <div className="site_header">
        
        <a className='site_header-logo' href="/">
        <h1>{logo}</h1>
          </a>
        <nav className='site_header-nav'>
          <ul>
            {
              nav.map((item, index, ) => {
                return(
                  <li key={index} className='site_header-link'>
                    <a href="/">{item}</a>
                  </li>

                  
                )
              })
            }

            
          </ul>

            <button className='site_header-btn' >{btn}</button>
          
        </nav>

      </div>
    </div>
  )
}

export default Header


