import { footerNavItems, socialLinks } from '../../data/menuData'
import InertButton from '../common/InertButton'

export default function Footer() {
  return (
    <footer>
      <div className="footertopcontainer">
        <div className="outergrid">
          <div className="footertop">
            <div className="footertopcol">
              <h3>Navigation</h3>
              <nav className="footernav">
                <ul id="menu-footer-menu" className="menu">
                  {footerNavItems.map((item) => (
                    <li key={item.label} className="menu-item">
                      <InertButton variant="nav" className="footer-nav-btn">
                        {item.label}
                      </InertButton>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="footertopcol">
              <h3>Contacts</h3>
              <div className="footeraddresscontainer">
                <div className="footeraddress">
                  <p>
                    <strong>MALAWI OFFICE</strong>
                  </p>
                  <p>
                    Plot 111, Zomba Street, Area 10,
                    <br />
                    P.O Box 31024, City Centre, Lilongwe 3, Malawi
                    <br />
                    +265 995 495 143
                    <br />
                    info@afidep.org
                  </p>
                </div>
                <div className="footeraddress">
                  <p>
                    <strong>KENYA OFFICE</strong>
                  </p>
                  <p>
                    1st Floor (Block B), Westcom Point Building, Mahiga Mairu Avenue, off Waiyaki Way,
                    <br />
                    P.O. Box 14688-00800, Westlands, Nairobi, Kenya
                    <br />
                    +254 20 4343 116 | +254 716 002 059
                    <br />
                    info@afidep.org
                  </p>
                </div>
              </div>
            </div>

            <div className="footertopcol">
              <h3>Subscribe To Email Updates</h3>
              <div className="footersubscribecontainer">
                <div className="footersubscribe">
                  <InertButton variant="subscribe">Subscribe</InertButton>
                </div>
              </div>
              <h3>Follow Us</h3>
              <div className="footersocialcontainer">
                {socialLinks.map((social) => (
                  <div key={social.label} className="footersocialicon">
                    <InertButton variant="social" className="social-icon-wrap" aria-label={social.label}>
                      <img src={social.icon} alt={social.label} />
                    </InertButton>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footerbottomcontainer">
        <div className="outergrid">
          <div className="footerbottom">
            Copyright © 2026. Institute for Policy Research (IPR). All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
