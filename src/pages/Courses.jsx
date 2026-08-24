import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
export default function Courses() {
    const [courses, setCourses] = useState([]);
    useEffect(() => {
        fetch("https://6a875d0970fbbd308f98f492.mockapi.io/courses")
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setCourses(data);
            });
    }, []);
    return (
        <section className="container-fluid courses-section">
            <div className="row align-items-center">

                <div className="col-md-6">
                    <h2>Explore Courses</h2>
                    <p>Discover knowledge to advance your career.</p>
                </div>
                <div className="col-md-6">
                    <div className="search-box">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search for courses, skills, or mentors..."
                        />
                    </div>
                </div>
            </div>
            <div className="d-flex gap-2 categories mb-4">
                <button className="btn btn-primary active">
                    All Courses
                </button>
                <button className="btn btn-outline-secondary btn-courses">
                    Development
                </button>

                <button className="btn btn-outline-secondary btn-courses">
                    Design
                </button>

                <button className="btn btn-outline-secondary btn-courses">
                    Business
                </button>
                <button className="btn btn-outline-secondary btn-courses">
                    Marketing
                </button>
                <button className="btn btn-outline-secondary btn-courses">
                    Data Science
                </button>
                <button className="btn btn-outline-secondary btn-courses">
                    Cloud Computing
                </button>
            </div>
            <div className="row">

                {courses.map((course) => (

                    <div className="col-md-4 mb-4" key={course.id}>
                        <Link to={`/courses/${course.id}`} className="text-decoration-none">
                            <div className="card h-100">
                                <img src={course.image} className="card-img-top course-img" />
                                <div className="card-body">
                                    <span className="badge course-category">
                                        {course.category}
                                    </span>
                                    <h5 className="card-title course-title">
                                        {course.title}
                                    </h5>
                                    <p className="card-text">
                                        {course.description}
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <span>{course.level}</span>
                                        <span>{course.instructor}</span>
                                    </div>

                                    <div className="d-flex justify-content-between mt-3 mb-4">
                                        <strong>⭐ {course.rating}</strong>
                                        <strong>${course.price}</strong>
                                    </div>
                                    <button className="btn btn-primary enroll-btn">Enroll Now</button>
                                </div>
                            </div>
                        </Link>

                    </div>

                ))}

            </div>
        </section>
    )
}
