import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ASSETS } from '../../config/assets'
import { mainNavItems } from '../../data/menuData'
import type { NavItem } from '../../data/menuData'
import InertButton from '../common/InertButton'

function MobileNavItem({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  return (
    <li className={`menu-item menu-item-depth-${depth}`}>
      <InertButton variant="nav" className="mobile-nav-label">
        {item.label}
      </InertButton>
      {item.children && item.children.length > 0 && (
        <ul className="sub-menu">
          {item.children.map((child) => (
            <MobileNavItem key={child.label} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [langOpen, setLangOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <header id="top">
      <div className={`headercontainer${mobileOpen ? ' mobilemenu-open' : ''}`}>
        <div className="outergrid">
          <div className="logonav header-bar">
            <div className="logo logo--ipr">
              <Link to="/">
                <img src={ASSETS.logo} alt="IPR — Institute for Policy Research" />
              </Link>
            </div>

            <div className="header-bar__nav navsearch">
              <nav className="ubermenu ubermenu-main" aria-label="Main navigation">
                <ul className="ubermenu-nav main-nav-list">
                  {mainNavItems.map((item) => (
                    <li
                      key={item.label}
                      className={
                        item.isDonate
                          ? 'donate-menu-button ubermenu-item-level-0'
                          : 'ubermenu-item-level-0'
                      }
                    >
                      <InertButton variant={item.isDonate ? 'donate' : 'nav'} className="ubermenu-target">
                        <span className="ubermenu-target-title">{item.label}</span>
                        {!item.isDonate && item.children && item.children.length > 0 && (
                          <i className="fa-solid fa-angle-down nav-chevron" aria-hidden="true" />
                        )}
                      </InertButton>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="header-bar__actions langnavsearch">
              <div className="langswitcher">
                <div
                  role="navigation"
                  aria-label="Language Switcher"
                  className="wpml-ls-statics-shortcode_actions wpml-ls wpml-ls-legacy-dropdown"
                >
                  <ul>
                    <li className="wpml-ls-item wpml-ls-item-en wpml-ls-current-language wpml-ls-item-legacy-dropdown">
                      <button
                        type="button"
                        className="wpml-ls-item-toggle"
                        aria-expanded={langOpen}
                        onClick={() => setLangOpen(!langOpen)}
                      >
                        <img className="wpml-ls-flag" src={ASSETS.flags.en} alt="" width={18} height={12} />
                        <span className="wpml-ls-native">English</span>
                        <i className="fa-solid fa-chevron-down lang-chevron" aria-hidden="true" />
                      </button>
                      {langOpen && (
                        <ul className="wpml-ls-sub-menu">
                          <li className="wpml-ls-item wpml-ls-item-fr">
                            <button type="button" className="wpml-ls-link lang-option">
                              <img className="wpml-ls-flag" src={ASSETS.flags.fr} alt="" width={18} height={12} />
                              <span className="wpml-ls-native">Français</span>
                            </button>
                          </li>
                        </ul>
                      )}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="searchbox">
                <form role="search" onSubmit={handleSearch}>
                  <input
                    type="text"
                    placeholder="Search..."
                    name="s"
                    title="Search:"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" className="btnsearchbtn" aria-label="Search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="mobilemenu">
          <button
            type="button"
            id="mobilemenu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>

          <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)} aria-hidden="true" />

          <div id="sidr" className="sidr right" style={{ transition: 'right 0.2s' }}>
            <button type="button" className="sidr-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
            <ul className="menu">
              {mainNavItems
                .filter((item) => !item.isDonate)
                .map((item) => (
                  <MobileNavItem key={item.label} item={item} />
                ))}
              <li className="donate-menu-button menu-item">
                <InertButton variant="donate">Donate</InertButton>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
