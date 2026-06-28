import { multimedia, publications } from '../../data/homeData'
import InertButton from '../common/InertButton'
import SummaryBox from '../common/SummaryBox'

export function HomePublications() {
  return (
    <>
      <div className="mainheading">
        <h2>Recent Publications</h2>
      </div>
      <div className="homepublications">
        {publications.map((item) => (
          <SummaryBox key={item.id} item={item} />
        ))}
      </div>
      <div className="viewalllink">
        <InertButton variant="viewall">View All Publications</InertButton>
      </div>
    </>
  )
}

export function HomeMultimedia() {
  return (
    <>
      <div className="mainheading">
        <h2>Latest Multimedia</h2>
      </div>
      <div className="homemultimedia">
        {multimedia.map((item) => (
          <SummaryBox key={item.id} item={item} />
        ))}
      </div>
      <div className="viewalllink">
        <InertButton variant="viewall">View All Multimedia</InertButton>
      </div>
    </>
  )
}

export function HomeEvents() {
  return (
    <>
      <div className="mainheading">
        <h2>Upcoming Events</h2>
      </div>
      <div className="homeevents" />
      <div className="viewalllink">
        <InertButton variant="viewall">View All Upcoming Events</InertButton>
      </div>
    </>
  )
}
