import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <section className="not-found-section">

            <div className="not-found-content">

                <h1>404</h1>

                <h2>PAGE NOT FOUND.</h2>

                <p>
                    Looks like you've ventured off the syllabus.
                    <br />
                    The page you are looking for doesn't exist or has been moved.
                    Let's get
                    <br />
                    you back on track to your coding journey.
                </p>

                <Link to="/" className="back-home-btn">
                    <i className="bi bi-house"></i>
                    Back to Home
                </Link>

            </div>

        </section>
    )
}