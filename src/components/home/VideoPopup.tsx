interface VideoPopupProps {
  open: boolean
  onClose: () => void
}

export default function VideoPopup({ open, onClose }: VideoPopupProps) {
  if (!open) return null

  return (
    <div
      className="video-popup-overlay open"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
    >
      <div className="video-popup-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="b-close" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
        <div className="video-popup-placeholder">
          <img src="/assets/images/homeaboutvideo.jpg" alt="AFIDEP about video" />
          <p>Video preview (local demo)</p>
        </div>
      </div>
    </div>
  )
}
