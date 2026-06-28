import { focusAreas } from '../../data/homeData'
import InertButton from '../common/InertButton'

export default function HomeFocusAreas() {
  return (
    <>
      <div className="mainheading">
        <h2>Our Focus Areas</h2>
      </div>
      <div className="homefocusareas">
        {focusAreas.map((area) => (
          <div key={area.id} className="summarybox topimg">
            <div className="summaryimage">
              <img src={area.image} alt="" />
            </div>
            <div className="summarycontent">
              <div className="summarytitle">{area.title}</div>
              <div className="summarytext">{area.text}</div>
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
