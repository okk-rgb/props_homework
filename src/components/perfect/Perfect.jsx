import './Perfect.css'
import PImg from '../../assets/perfect_img.png'

const Perfect = ({h3_title, p_title, second_p1, second_p2}) => {
  return (
    <div className='container'>
      <div className="perfect_wrapper">
        <div className="wrapper_title">
          <h3>{h3_title}</h3>

          <p>{p_title}</p>
        </div>
        <div className="wrapper_second-title">
          <div className="second_title-img">
            <img src={PImg} alt="" />
          </div>
          <div className="second_title-text"> 
            <p className='p_p1'>{second_p1}</p>

            <p className='p_p2'>{second_p2}</p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Perfect
