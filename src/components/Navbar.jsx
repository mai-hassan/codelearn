import React from 'react'
import { Link } from "react-router-dom";
export default function Navbar() {
    return (
        <nav className='navbar main-navbar'>
            <div className="container d-flex justify-content-between">
                <Link className="text-decoration-none d-flex gap-2 fs-4 fw-bold" to="/">
                    <i className="bi bi-mortarboard fs-3"></i>
                    CodeLearn</Link>
                <ul className='d-flex list-unstyled gap-3 '>
                    <li><Link className=" main-links" to="/">Home</Link></li>
                    <li><Link className=" main-links" to="/courses">Courses</Link></li>
                    <li><Link className=" main-links" to="/search">Search</Link></li>
                    <li><Link className=" main-links" to="/contact">Contact</Link></li>
                </ul>
            </div>
        </nav>
    )
}
