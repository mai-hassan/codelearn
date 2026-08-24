import React from 'react'

export default function Contact() {
    return (
        <section className="contact-section">

            <div className="contact-header">
                <h1>Get in Touch</h1>

                <p>
                    Have questions about our courses or need support?
                    Our team is here to help
                    <br />
                    you on your coding journey.
                </p>
            </div>
            <div className="contact-content">

                <div className="contact-left">

                    <div className="contact-info">

                        <h2>Contact Information</h2>

                        <div className="contact-item">
                            <i className="bi bi-envelope"></i>

                            <div>
                                <strong>Email</strong>
                                <a href="mailto:support@codelearn.com">
                                    support@codelearn.com
                                </a>
                            </div>
                        </div>

                        <div className="contact-item">
                            <i className="bi bi-telephone"></i>

                            <div>
                                <strong>Phone</strong>
                                <span>+1 (555) 123-4567</span>
                            </div>
                        </div>

                        <div className="contact-item">
                            <i className="bi bi-geo-alt"></i>

                            <div>
                                <strong>Address</strong>
                                <span>
                                    Information Technology Institute (ITI)
                                    <br />
                                    Qena, Egypt
                                </span>
                            </div>
                        </div>

                    </div>
                    <div className="contact-map">
                        <iframe
                            src="https://www.google.com/maps?q=ITI%20Qena%20Egypt&output=embed"
                            loading="lazy"
                            title="ITI Qena Location"
                        ></iframe>
                    </div>

                </div>
                <div className="contact-form">

                    <h2>Send us a Message</h2>

                    <div className="mb-3">
                        <label>Full Name</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Jane Doe"
                        />
                    </div>

                    <div className="mb-3">
                        <label>Email Address</label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="jane@example.com"
                        />
                    </div>

                    <div className="mb-3">
                        <label>Subject (Optional)</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="How can we help?"
                        />
                    </div>

                    <div className="mb-3">
                        <label>Message</label>

                        <textarea
                            className="form-control"
                            rows="5"
                            placeholder="Your message here..."
                        ></textarea>
                    </div>

                    <button className="btn btn-primary submit-message">
                        Submit Message
                        <i className="bi bi-send"></i>
                    </button>

                </div>
            </div>
        </section>
    )
}
