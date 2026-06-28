import { featuredResources } from '../../data/homeData'
import SummaryBox from '../common/SummaryBox'

export default function HomeFeaturedResources() {
  return (
    <div className="homefeaturedresources">
      {featuredResources.map((item) => (
        <SummaryBox key={item.id} item={item} />
      ))}
    </div>
  )
}
