import { Outlet } from 'react-router-dom'
import BackToTop from './BackToTop'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  return (
    <>
      <BackToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
