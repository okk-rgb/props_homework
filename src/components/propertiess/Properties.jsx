import './Properties.css'

const Properties = ({props_h3, props_p, card}) => {
  return (
    <div className='container'>
      <div className="properties_wrapper">
        <div className="properties_title">
          <h3>{props_h3}</h3>

          <p>{props_p}</p>
        </div>
        <div className="properties_cards">
          {
            card.map((item, index) => {
              return(
                <div key={index} className="card">
                  <img style={{ width: '250px', height: '250px', paddingBottom: '30px'}} src={item.thumbnail} alt="" />
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Properties
