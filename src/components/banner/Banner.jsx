import './Banner.css'
import { IoIosSearch } from "react-icons/io";

const Banner = ({h2_title, h3_title, banner_btn}) => {
  return (
    <div className='container'>
      <div className="banner_wrapper">
        <div   className="banner-title">
          <div className="title_text">
          <h2>{h2_title}</h2>
          <h3>{h3_title}</h3>
          </div>

          
          <p className='title_first-p'>Discover A Place You’ll Love To Live</p>

          <p className='title_second-p'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac fermentum congue, diam urna finibus lectus, at rhoncus massa ante </p>
        

          <div className="searchbar_wrapper">
            <IoIosSearch />
            <input type="text" placeholder='Search Property'/>
            <button className='search_btn'>{banner_btn}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner
