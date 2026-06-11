import { Link } from 'react-router-dom'
import { contact } from '../data/cars'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">
              Absolute <b>Pace</b>
            </p>
            <p style={{ marginTop: '0.75rem', maxWidth: '40ch' }}>
              {contact.entity}, trading as Absolute Pace. Manufacturer of the PACE 427, PACE GT and
              PACE Skeleton on the Gold Coast, Queensland.
            </p>
            <p className="mono" style={{ marginTop: '0.9rem' }}>
              {contact.abn}
            </p>
          </div>
          <div>
            <h4>The cars</h4>
            <ul>
              <li>
                <Link to="/pace-427">PACE 427 roadster</Link>
              </li>
              <li>
                <Link to="/pace-gt">PACE GT coupe</Link>
              </li>
              <li>
                <Link to="/pace-skeleton">PACE Skeleton clubman</Link>
              </li>
              <li>
                <Link to="/build">Build &amp; registration</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href="tel:1300548227">{contact.phone1300Label}</a>
              </li>
              <li>
                <a href="tel:+61731030957">{contact.phoneLocal}</a>
              </li>
              <li>{contact.address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p>
            © {new Date().getFullYear()} {contact.entity}. All rights reserved. "Cobra", "Shelby",
            "AC", "GT40" and "Ford" are registered trademarks of their respective owners.{' '}
            {contact.entity} is in no way connected to the holders of these or any other rights
            involving the original vehicles. Vehicle imagery on this site includes representative
            photography. Prices in AUD including GST, current at publication and subject to change;
            confirm before ordering.
          </p>
        </div>
      </div>
    </footer>
  )
}
