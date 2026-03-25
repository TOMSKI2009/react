function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="section-inner">
                <h2 className="section-title">Get In Touch</h2>
                    <div className="contact-content">
                        <p className="contact-desc">
                            I'm currently open to new opportunities and exciting projects.
                            Whether you have a question or just want to say hi, feel free to reach out - 
                            I'll do my best to get back to you!
                        </p>
                        <a href="mailto:hello@example.com" className="contact-email">
                            hello@example.com
                        </a>
                        <div className="contact-social">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            GitHub
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="linkedin">
                            LinkedIn
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            Twitter
                        </a>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact