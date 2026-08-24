import React from 'react'
import { Link } from 'react-router-dom'
export default function Footer() {
    return (

        <footer className="footer">
            <div className="container">

                <div className="footer-content">

                    {/* Brand */}
                    <div className="footer-brand">
                        <h2>CodeLearn</h2>

                        <p>
                            Learn, practice, and build your coding skills
                            with CodeLearn.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <Link className=" last-links" to="/">Home</Link>
                        <Link className=" last-links" to="/courses">Courses</Link>
                        <Link className=" last-links" to="/search">Search</Link>
                        <Link className=" last-links" to="/contact">Contact</Link>
                    </div>

                    {/* Resources */}
                    <div className="footer-links">
                        <h3>Resources</h3>
                        <Link className=" last-links" to="#">About Us</Link>
                        <Link className=" last-links" to="#">Learning Paths</Link>
                        <Link className=" last-links" to="#">FAQ</Link>
                        <Link className=" last-links" to="#">Help Center</Link>
                    </div>

                </div>

                {/* Bottom */}
                <div className="footer-bottom">
                    <p>
                        © 2026 CodeLearn. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    )
}
