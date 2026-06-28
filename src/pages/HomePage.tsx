import HomeFeaturedResources from '../components/home/HomeFeaturedResources'
import HomeFocusAreas from '../components/home/HomeFocusAreas'
import HomeHero from '../components/home/HomeHero'
import HomeObjectives from '../components/home/HomeObjectives'
import { HomeEvents, HomeMultimedia, HomePublications } from '../components/home/HomeSections'

export default function HomePage() {
  return (
    <div className="outergrid">
      <HomeHero />
      <HomeFeaturedResources />
      <HomeFocusAreas />
      <HomeObjectives />
      <HomePublications />
      <HomeMultimedia />
      <HomeEvents />
    </div>
  )
}
