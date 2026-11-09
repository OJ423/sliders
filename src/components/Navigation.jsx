import { Link, NavLink } from "react-router-dom"
import '../Navbar.css'
import {
  AllInclusive as AllInclusiveIcon,
  QueryStats as QueryStatsIcon,
  QuestionMark as QuestionMarkIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material'
import lightLogo from '../assets/sliders-logo-white.png'

export default function Navigation(){

  return(
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <Link to="/">
            <picture>
              <img
                src={lightLogo}
                alt="Sliders logo"
              />
            </picture>
          </Link>
        </div>
        <div className={`nav-elements`}>
          <ul>
            <li><NavLink aria-label="Play the daily game" to="/"><ScheduleIcon /></NavLink></li>
            <li><NavLink aria-label="Practice sliders" to="/practice"><AllInclusiveIcon /></NavLink></li>
            <li><NavLink aria-label="View your stats" to="/stats"><QueryStatsIcon /></NavLink></li>
            <li><NavLink aria-label="How to play sliders" to="/help"><QuestionMarkIcon /></NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}