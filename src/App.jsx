import Banner from './components/banner/Banner'
import Header from './components/header/Header'
import Perfect from './components/perfect/Perfect'

const nav_link = ['Home', 'About']

const App = () => {
  return (
    <div>
      
      <Header logo={'Gardenly'} nav={nav_link} btn="Menu" 
      
      />


      <Banner h2_title={'Gardenly'} h3_title={'Real Estate'} banner_btn={'Search'}/>



      <Perfect h3_title={'The Perfect Place To Live With Your Family'} p_title={'Discover A Place You’ll Love To Live'} second_p1={'About Us'} second_p2={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tincidunt, mi ac fermentum congue, diam urna finibus lectus, at rhoncus massa ante Lorem ipsum dolor'}/>

    </div>
  )
}

export default App
