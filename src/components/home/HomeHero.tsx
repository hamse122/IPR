import { useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { ASSETS } from '../../config/assets'
import { sliderPosts } from '../../data/homeData'
import InertButton from '../common/InertButton'
import SummaryBox from '../common/SummaryBox'
import VideoPopup from './VideoPopup'

export default function HomeHero() {
  const [videoOpen, setVideoOpen] = useState(false)
  const paginationRef = useRef<HTMLDivElement>(null)

  const bindPagination = (swiper: SwiperType) => {
    const pagination = swiper.params.pagination
    if (pagination && typeof pagination !== 'boolean' && paginationRef.current) {
      pagination.el = paginationRef.current
      swiper.pagination.destroy()
      swiper.pagination.init()
      swiper.pagination.render()
      swiper.pagination.update()
    }
  }

  return (
    <>
      <div className="homesliderourstory">
        <div className="homeslidercontainer">
          <div className="hero-carousel">
            <div ref={paginationRef} className="hero-carousel-pagination" aria-label="Carousel pagination" />
            <Swiper
              className="homeslider"
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              spaceBetween={0}
              loop
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true, el: paginationRef.current }}
              onBeforeInit={bindPagination}
              onSwiper={bindPagination}
            >
              {sliderPosts.map((post) => (
                <SwiperSlide key={post.id}>
                  <SummaryBox item={post} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <div className="homeourstory">
          <div className="coloredbox">
            <p>
              <strong>Evidence for Development (Evi4Dev) Conference</strong>
            </p>
            <p>
              The African Institute for Development Policy (AFIDEP), African Union Development Agency
              (AUDA-NEPAD), and Science for Africa Foundation, in partnership with other institutions,
              hosted the first-ever Evidence for Development (Evi4Dev) Conference on May 6–8, 2025, in
              Nairobi, Kenya. The conference centred on research, data, and innovations in Africa&apos;s
              development efforts to accelerate progress towards the realisation of the African Union&apos;s
              Agenda 2063, and the United Nations 2030 Agenda for Sustainable Development.
            </p>
            <div className="coloredboxlinks">
              <p>
                <InertButton variant="coloredbox">Learn more&nbsp;</InertButton>
              </p>
            </div>
          </div>

          <div className="videobox">
            <button
              type="button"
              className="popupclick"
              onClick={() => setVideoOpen(true)}
              aria-label="Play about video"
            >
              <img src={ASSETS.homeVideoThumb} alt="Watch AFIDEP about video" />
              <span className="videobox-play" aria-hidden="true">
                <i className="fa-solid fa-play" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <VideoPopup open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  )
}
