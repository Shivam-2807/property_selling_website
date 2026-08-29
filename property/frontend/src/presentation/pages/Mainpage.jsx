import Herosection from '../components/Herosection'
import FeaturedProperties from '../components/FeaturedProperties'
import { Outlet } from 'react-router'

const Mainpage = () => {
  return (
    <>
      <Herosection/>
      <FeaturedProperties/>
      <Outlet/>
    </>
  )
}

export default Mainpage
