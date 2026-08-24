import React from 'react'
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div>

      <div className="container-fluid hero-sec">
        <div className="row">

          <div className="col-md-6">
            <span className="badge bg-primary-subtle text-primary">
              ⚙ #1 Platform for Tech Skills
            </span>

            <h1>
              Master New Skills
              <br />
              <span className="text-primary">Today</span>
            </h1>

            <p>
              Unlock your potential with expert-led courses in coding, design,
              and business. Start learning today and build a brighter future
              with lifelong access to premium content.
            </p>

            <div className="buttons d-flex gap-3">
              <button className="btn1">
                Explore Courses
              </button>

              <button className="btn2">
                View Pricing
              </button>
            </div>
          </div>
          <div className="col-md-6">
            <img alt="Students learning" className="image img-fluid" data-alt="A high-quality, bright photograph of a diverse group of young professionals collaborating around a large wooden table in a modern, sunlit office space. They are looking at laptops and a tablet, smiling and engaged in a coding bootcamp or workshop setting. The scene conveys a sense of focused, energetic learning in a contemporary corporate environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAilDu7P0E7_K9AFCMj8ZkpyodYzVe0WVs0yMouZq3kBXAHHyMxQvB0hlLex-9SZZttH5bqpZqm5xeuoxzepDqy2Y9upBaHusO1G63EJTUOMxBKCOfrW0OtPIUlZ3hhD85b9yBXShsaJUITFZRdvnEE9qYMgcBiN4eQtb-1E37UHMC6W4A18ZgQMWi2WPf9G9wao-Rh45Wanrny-DAGcAUE7RAOZlp-mQzrCsiMK-mgA9OwyMr6LoTzLw" />
          </div>
        </div>
      </div>
      {/* /////////////////////////////////////////////////////////// */}
      <section className="container-fluid pupular-courses">
        <div className="row justify-content-between">
          <div className="col-md-6">
            <h2>Featured Courses</h2>
            <p>Top-rated programs to accelerate your career.</p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4">
            <div className="card h-100">

              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDd57m4ONrGodB59iC3E8eMfPJuJZtPonfJfeoWpOmiYjgKMDC6mU64YKT1NOGp8RZY8dh3r-REBPciAlzknROQs3opYzX2y0--0FxZ6Oj28PusXOcAor6U_tv04tYxk5Yp9Yfu5zY8yZjxzYxyj5kO5BtBWNkCM3G8Dpd1StuvKHKsW0z9lpZTpCnvBgsWU36uGy-XqbgpG8Br-2QK4znhgjrqyPoNUBLdBEr1Ip40Dt7ItukBvicvg" className="card-img-top course-img" alt="..." />

              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <span className='span-card'>Web Dev</span>
                  <span className='span-card'>12 Weeks</span>
                </div>

                <h5 className="card-title">
                  Complete Full-Stack Web Development Bootcamp
                </h5>
                <p className="card-text">
                  Master React, Node.js, and modern web architecture from scratch.
                </p>
                <div className="d-flex justify-content-between">
                  <span className='span-card'>Dr. Smith</span>
                  <strong>$199</strong>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card h-100">

              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO2Hb_mPPOW-qEL5jZrNHMgblvu7XcJb3NJrqm9TdTcTDGd02j6-wCAmadMDgJTsmbGLYtMItPoXoB1acwujqrVk0bIsMtVKr-6Pg1cDBaMW3TmlsSpp1TzeqUW5TKsEXCSHAm9lmlimtwcTLXpwKEPafKI7imohqyskaEckQbncSUtGu-uYthl8-QP0R-19A_uHSZRhmdmVwwUOgSOfkiCIDIx7rzxTZEU8krkODBKaUaYuBK0936CA" className="card-img-top course-img" alt="..." />

              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <span className='span-card'>Design</span>
                  <span className='span-card'>6 Weeks</span>
                </div>

                <h5 className="card-title">
                  UI/UX Design
                  <br />
                  Masterclass: From
                </h5>
                <p className="card-text">
                  Design beautiful, intuitive interfaces and master industry-standard tools.
                </p>
                <div className="d-flex justify-content-between">
                  <span className='span-card'>J. Taylor</span>
                  <strong>$129</strong>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card h-100">

              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFLZLXw5BLuc2virOuUoRaewpdqKN_mKXSzHlsjIlCrHocliSY5SD2A1lVrnKVF-_mGKk6n0BzuvaLNO4K2O_FQHAHtOhb1i8oXCw0ONeQOTq9hTaH9cjat8Q6U7vBYRSkO8G_0bYEt_lQX6DjKygk9FVKX4dbbut1CCPPnCHTT-J3WkDutqwS5dLABQJT0EMfNpVnfHlYVoVKEjjCRpl3vsu90YVvHdLybvOp76rvAFZ7Y2g-RYL3ew" className="card-img-top course-img" alt="..." />

              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <span className='span-card'>Data Science</span>
                  <span className='span-card'>8 Weeks</span>
                </div>

                <h5 className="card-title">
                  Python for Data Science and Machine Learning
                </h5>
                <p className="card-text">
                  Learn to analyze data, create beautiful visualizations, and use powerful ML
                </p>
                <div className="d-flex justify-content-between">
                  <span className='span-card'>A. Chen</span>
                  <strong>$149</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
