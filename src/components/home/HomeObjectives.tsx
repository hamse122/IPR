import { objectives } from '../../data/homeData'
import InertButton from '../common/InertButton'

export default function HomeObjectives() {
  return (
    <>
      <div className="mainheading">
        <h2>Our Objectives</h2>
      </div>
      <div className="homefocusareas">
        {objectives.map((obj) => (
          <div key={obj.id} className="summarybox topimg">
            <div className="summarycontent">
              <div className="summarytitle">{obj.title}</div>
              <div className="summarytext">{obj.text}</div>
              <div className="summarylink">
                <InertButton variant="learn" className="summary-link-text">
                  Learn More
                </InertButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
