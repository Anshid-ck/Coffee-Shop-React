import React from 'react'
import '../assets/css/index.css'
import { FaApple, FaGooglePlay } from 'react-icons/fa'

const Downloadapp = () => {
  return (
    <div>
        <section id ="download-app">
            {/* img */}
            <div className="app-img">
                <img src="" alt="app" />
            </div>
            <div className="download-app-text">
                <strong>Download App</strong>
                <p>Lorem  ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet</p>
                <div className="download-btns">
                    <a href="">
                        <img src="" alt="app store" />
                    </a>
                    <a href="">
                        <img src="" alt="PlayStore" />
                    </a>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Downloadapp