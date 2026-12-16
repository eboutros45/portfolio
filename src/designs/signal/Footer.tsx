import './setup'
import { site } from '../../content/site'

export default function SignalFooter() {
  return (
    <footer className="ed-footer">
      <div className="ed-wrap">
        <p className="ed-footer__mark" aria-hidden>
          EB<span>.</span>
        </p>
        <div className="ed-footer__row">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Designed and built in {site.location}.</p>
        </div>
      </div>
    </footer>
  )
}
