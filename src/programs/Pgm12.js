import "./styles/Pgm12.css";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Cpu,
  Briefcase,
  ShieldCheck,
  Phone,
  Mail,
  Globe,
  MapPin,
  ChevronRight,
} from "lucide-react";

export default function SDMITCSEWebsite() {
  return (
    <div>
      {/* ================= NAVBAR ================= */}
      <header>
        <div className="container navbar">
          <div className="logo">
            <h1>
              SDMIT <span>CSE</span>
            </h1>
            <p>Department of Computer Science & Engineering</p>
          </div>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#highlights">Highlights</a>
            <a href="#labs">Labs</a>
            <a href="#placements">Placements</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <motion.div
            className="slide-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-badge">
              <GraduationCap size={18} /> Admissions Open 2026
            </div>

            <h1 className="hero-title">
              Department of
              <span> Computer Science </span>
              & Engineering
            </h1>

            <p className="hero-description">
              Empowering future innovators through quality education,
              advanced research, industry-oriented learning, and
              cutting-edge technologies.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">
                Explore Department
              </button>

              <button className="btn-secondary">
                Apply Now
              </button>
            </div>
          </motion.div>

          <motion.div
            className="hero-image zoom-in"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="Students"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="section" id="about">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-subtitle">About Department</div>
            <h2 className="section-title">
              Excellence in Education & Innovation
            </h2>
            <p className="section-description">
              Established in 2007, the Department of Computer Science and
              Engineering has consistently progressed with strong academic,
              innovation, and research culture.
            </p>
          </div>

          <div className="cards">
            <div className="card fade-up">
              <div className="card-icon">
                <Cpu size={38} />
              </div>
              <h3>Advanced Technologies</h3>
              <p>
                Training in Artificial Intelligence, Machine Learning,
                Data Science, Cyber Security, Blockchain, and Cloud.
              </p>
            </div>

            <div className="card fade-up">
              <div className="card-icon">
                <ShieldCheck size={38} />
              </div>
              <h3>Research & Innovation</h3>
              <p>
                VTU-recognized research center with focus on innovation,
                automation, and modern computing technologies.
              </p>
            </div>

            <div className="card fade-up">
              <div className="card-icon">
                <Briefcase size={38} />
              </div>
              <h3>Placement Support</h3>
              <p>
                Comprehensive career development programs, coding,
                aptitude training, and industry interaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="section">
        <div className="container">
          <div className="stats">
            <div className="stat-box fade-up">
              <h2>2007</h2>
              <p>Established</p>
            </div>

            <div className="stat-box fade-up">
              <h2>400+</h2>
              <p>Students</p>
            </div>

            <div className="stat-box fade-up">
              <h2>95%</h2>
              <p>Placement Support</p>
            </div>

           
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES ================= */}
      <section className="section" id="highlights">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-subtitle">
              Emerging Technologies
            </div>

            <h2 className="section-title">
              Future Ready Learning
            </h2>

            <p className="section-description">
              Students are trained in modern technologies aligned with
              evolving industry trends.
            </p>
          </div>

          <div className="tech-grid">
            {[
              "Artificial Intelligence",
              "Machine Learning",
              "Cyber Security",
              "Cloud Computing",
              "Blockchain",
              "IoT",
              "Data Science",
              "DevOps",
              "Deep Learning",
              "Quantum Computing",
            ].map((tech, index) => (
              <div className="tech fade-up" key={index}>
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="section contact" id="contact">
        <div className="container contact-grid">
          <div className="slide-left">
            <h2 className="contact-title">
              Get In Touch
            </h2>

            <p className="contact-description">
              Connect with the Department of Computer Science &
              Engineering for admissions, placements, and academic
              information.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>08256 - 236621</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>office@sdmit.in</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Globe />
                </div>
                <div>
                  <h4>Website</h4>
                  <p>sdmit.in</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Ujire, Karnataka</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form slide-right">
            <h3>Enquiry Form</h3>

            <div className="form-group">
              <input type="text" placeholder="Your Name" />
            </div>

            <div className="form-group">
              <input type="email" placeholder="Email Address" />
            </div>

            <div className="form-group">
              <input type="text" placeholder="Phone Number" />
            </div>

            <div className="form-group">
              <textarea placeholder="Your Message"></textarea>
            </div>

            <button className="btn-primary">
              Submit Enquiry <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        <div className="container">
          <h3>SDMIT CSE Department</h3>
          <p>
            © 2026 SDM Institute Of Technology. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
