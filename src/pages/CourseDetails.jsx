import React from 'react'
import { Link } from 'react-router-dom'
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
export default function CourseDetails() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    useEffect(() => {

        fetch(`https://6a875d0970fbbd308f98f492.mockapi.io/courses/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setCourse(data);
            });

    }, [id]);
    if (!course) {
        return <p>Loading...</p>;
    }
    return (
        <section className="container-fluid course-details-section">

            <div className="container">

                <Link to="/courses" className="back-link">
                    ← Back to Courses
                </Link>


                <div className="row mt-5">

                    <div className="col-md-8">
                        <img
                            src={course.image}
                            className="img-fluid course-details-image"
                            alt={course.title}
                        />
                    </div>

                    <div className="col-md-4">
                        <div className="card course-enroll-card">

                            <div className="card-body">

                                <h3 className="course-price">
                                    ${course.price}
                                </h3>

                                <p>Full course access</p>

                                <button className="btn btn-primary w-100">
                                    Enroll Now
                                </button>
                                <div className='course-features mt-4'>
                                    <p>Or start a 7-day free trial</p>
                                    <h4>This course includes:</h4>
                                    <div>
                                        <i className="bi bi-play-circle"></i>
                                        <span>6.5 hours on-demand video</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-file-text"></i>
                                        <span>14 articles & resources</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-code-slash"></i>
                                        <span>25 coding exercises</span>
                                    </div>

                                    <div>
                                        <i className="bi bi-patch-check"></i>
                                        <span>Certificate of completion</span>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>

                </div>
                <span className="badge course-category mt-4">
                    {course.category}
                </span>

                <h1 className="course-details-title">
                    {course.title}
                </h1>

                <p className="course-details-description">
                    {course.description}
                </p>
                <div className="course-information mt-5">

                    <h2>Course Information</h2>

                    <div className="row mt-4">

                        <div className="col-md-6 mb-3">
                            <div className="info-item">
                                <span>Level</span>
                                <strong>{course.level}</strong>
                            </div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <div className="info-item">
                                <span>Instructor</span>
                                <strong>{course.instructor}</strong>
                            </div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <div className="info-item">
                                <span>Rating</span>
                                <strong>⭐ {course.rating}</strong>
                            </div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <div className="info-item">
                                <span>Price</span>
                                <strong>${course.price}</strong>
                            </div>
                        </div>

                    </div>

                </div>

                <div className="course-learn mt-5">

                    <h2>What You'll Learn</h2>

                    <div className="row mt-4">

                        <div className="col-md-6">
                            <p>✓ Build modern web applications</p>
                            <p>✓ Understand the fundamentals</p>
                        </div>

                        <div className="col-md-6">
                            <p>✓ Write clean and reusable code</p>
                            <p>✓ Work on real-world projects</p>
                        </div>

                    </div>

                </div>
                
            </div>

        </section >
    )
}
