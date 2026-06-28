import type { SummaryItem } from '../../data/homeData'
import InertButton from './InertButton'

interface SummaryBoxProps {
  item: SummaryItem
}

export default function SummaryBox({ item }: SummaryBoxProps) {
  const variant = item.variant ?? 'topimg'

  return (
    <div className={`summarybox ${variant}`}>
      {item.image && (
        <div className="summaryimage">
          <img src={item.image} alt="" decoding="async" />
        </div>
      )}
      <div className="summarycontent">
        <div className="summarydate">
          {item.date} /{' '}
          {item.categories.map((cat, i) => (
            <span key={cat.label}>
              {i > 0 && ', '}
              {cat.label}
            </span>
          ))}
        </div>
        <div className="summarytitle">{item.title}</div>
        {item.text && (
          <div className="summarytext">
            <p>{item.text}</p>
          </div>
        )}
        <div className="summarylink">
          <InertButton variant="learn" className="summary-link-text">
            Learn More
          </InertButton>
        </div>
      </div>
    </div>
  )
}
