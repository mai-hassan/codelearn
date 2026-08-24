import React from 'react'
import { useEffect, useState } from 'react'

export default function Search() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetch("https://6a875d0970fbbd308f98f492.mockapi.io/courses")
            .then((res) => res.json())
            .then((data) => {
                setCourses(data);
            });
    }, []);

    return (
        <section className="container-fluid search-page">

            <h1>Find Your Next Course</h1>
            <div className="search-page-box">

                <i className="bi bi-search"></i>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Search for courses..."
                />

                <button className="clear-search">
                    ×
                </button>

            </div>
            <div className="search-results-header">

                <p>
                    Showing <strong>{courses.length}</strong> results
                </p>

                <div className="search-actions">

                    <span>Sort by:</span>

                    <select className="form-select">
                        <option>Newest</option>
                        <option>Rating</option>
                        <option>Price</option>
                    </select>

                    <button className="btn filter-btn">
                        <i className="bi bi-sliders"></i>
                        Filters
                    </button>

                </div>

            </div>
            <div className="row mt-4">

                {courses.map((course) => (

                    <div className="col-lg-4 col-md-6 mb-4" key={course.id}>

                        <div className="card search-course-card">

                            <div className="position-relative">

                                <img
                                    src={course.image}
                                    className="card-img-top search-course-image"
                                    alt={course.title}
                                />

                                <span className="rating-badge">
                                    ⭐ {course.rating}
                                </span>

                            </div>

                            <div className="card-body">

                                <div className="d-flex gap-2 mb-2">
                                    <span className="course-tag">
                                        {course.category}
                                    </span>

                                    <span className="course-tag">
                                        {course.level}
                                    </span>
                                </div>

                                <h3 className="search-course-title">
                                    {course.title}
                                </h3>

                                <p className="search-course-description">
                                    {course.description}
                                </p>

                                <div className="course-instructor">
                                    <i className="bi bi-person-circle"></i>
                                    <span>{course.instructor}</span>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between align-items-center">

                                    <strong className="search-course-price">
                                        ${course.price}
                                    </strong>

                                    <button className="btn btn-primary enroll-btn">
                                        Enroll Now
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}


            </div>
            <div className="pagination-container">

                <button className="page-btn">
                    <i className="bi bi-chevron-left"></i>
                </button>

                <button className="page-btn active">
                    1
                </button>

                <button className="page-btn">
                    2
                </button>

                <button className="page-btn">
                    3
                </button>

                <span className="pagination-dots">...</span>

                <button className="page-btn">
                    4
                </button>

                <button className="page-btn">
                    <i className="bi bi-chevron-right"></i>
                </button>

            </div>

        </section>
    )
}