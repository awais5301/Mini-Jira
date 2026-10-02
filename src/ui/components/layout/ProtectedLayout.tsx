import { Outlet } from '@tanstack/react-router'
import Header from './header/Header'
import Slider from './slider/Slider'
import LoadingScreen from '../LoadingScreen'
import useMe from '../../hooks/useMe'

const ProtectedLayout = () => {
  const { loading } = useMe()

  if (loading) return <LoadingScreen />

  return (
    <>
      <Slider />
      <div className="ml-[16.666667%]">
        {/* <Header /> */}
        <main>
          <Outlet />
        </main>
      </div>
    </>
  )
}

export default ProtectedLayout