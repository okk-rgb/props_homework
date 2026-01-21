import Banner from './components/banner/Banner'
import Header from './components/header/Header'
import Perfect from './components/perfect/Perfect'
import Properties from './components/propertiess/Properties'
import Provide from './components/provide/Provide'

const nav_link = ['Home', 'About']

const props_cards = [
  {
    thumbnail: "https://www.gardenspaces.co.uk/wp-content/uploads/2022/02/Usage-Office-Main1.jpg", 
    title: 'Office Space',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac '
  }, 
  {
    thumbnail: "https://cdn.mos.cms.futurecdn.net/zTxpYGWrvsqEBqSUFnMUTd.jpg", 
    title: 'Appartments',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac '
  },
  {
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlrSGwXrqTr9z3LvrHGiz-ZikP4DRr9cAYFA&s", 
    title: 'Residential',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac '
  }
]

const ul_li = ['Property Listing', 'Property Search', 'Buyer Representation', 'Seller Representation', 'Rental Management', 'Lease Negotiation', 'Property Appraisal']

const App = () => {
  return (
    <div>
      
      <Header logo={'Gardenly'} nav={nav_link} btn="Menu" 
      
      />


      <Banner h2_title={'Gardenly'} h3_title={'Real Estate'} banner_btn={'Search'}/>



      <Perfect h3_title={'The Perfect Place To Live With Your Family'} p_title={'Discover A Place You’ll Love To Live'} second_p1={'About Us'} second_p2={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac fermentum congue, diam urna finibus lectus, at rhoncus massa ante Lorem ipsum dolor'}/>


      <Properties props_h3={'Discover Our Properties'} props_p={'Discover A Place You’ll Love To Live'}  card={props_cards}/>


      <Provide provide_h3={'We Provide Innovative Solutions For You'} provide_p={'Discover A Place You’ll Love To Live'} ul_p={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac fermentum congue, diam urna '}  lis={ul_li}/>

    </div>
  )
}

export default App
