import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function MotivationCard() {
  return (
    <section className="dash-motivation" aria-labelledby="dash-motivation-title">
      <div className="dash-motivation-copy">
        <strong id="dash-motivation-title">You are on the right track!</strong>
        <p>Keep going to achieve more milestones.</p>
        <Link className="dash-motivation-btn" to="/goals">
          View Goals <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <img className="dash-motivation-art" src="/images/rocket.png" alt="" width={178} height={178} loading="lazy" />
    </section>
  )
}
