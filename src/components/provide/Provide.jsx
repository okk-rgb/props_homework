import  './Provid.css'
import PrImg from '../../assets/provide_ul.png'


const Provide = ({provide_h3, provide_p, ul_p, lis}) => {
  return (
    <div className='container'>
      <div className="provide_wrapper">
        <div className="wrapper_title">
          <h3>{provide_h3}</h3>
          <p>{provide_p}</p>
        </div>
        <div className="wrapper_uls">
          <div className="uls_text">
            <p>{ul_p}</p>

            {
              lis.map((item, index) => {
                return (
                  <ul>
                    <li key={index}>
                      <a href="/">{item}</a>
                    </li>
                  </ul>
                )
              })
            }

          </div>
          <div className="uls_img">
            <img src={PrImg} alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Provide
