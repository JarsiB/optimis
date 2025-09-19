import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./SocialMediaPage.css";

export default function SocialMediaPage() {
 useEffect(() => {
     AOS.init({
       duration: 1000, 
       once: true,
     });
   }, []);

  return (
    <div>
      {/* Hero Section */}
      <header className="smm-hero d-flex align-items-center text-center text-white">
        <div className="container" data-aos="fade-up">
          <h1 className="smm-title">
            Grow Your Brand with <span>Social Media Marketing</span>
          </h1>
          <p className="smm-subtitle">
            Engage audiences, build trust, and boost conversions across all
            platforms.
          </p>
          <a
            href="#contact"
            className="btn btn-lg mt-3"
            data-aos="zoom-in"
            style={{ backgroundColor: "#fcd34d", borderRadius: "30%" }}
          >
            Get Started
          </a>
        </div>
      </header>

      {/* About Section */}
      <section className="smm-intro py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
              <img
                src="https://i.pinimg.com/736x/48/52/0c/48520c0b7267632180297fa906a6dd4a.jpg"
                alt="Social Media Marketing"
                className="img-fluid rounded shadow"
              />
            </div>

            {/* Right Content */}
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="fw-bold mb-3">
                Elevate Your Brand with Social Media Mastery
              </h2>
              <p className="mb-3">
                Social media is now a cornerstone of digital marketing. With
                billions of users active daily, platforms like Facebook,
                Instagram, LinkedIn, and Twitter offer unparalleled
                opportunities to grow your brand and engage your audience.
              </p>
              <p className="mb-3">
                Our team helps you craft powerful campaigns, create engaging
                content, and build meaningful connections that drive conversions
                and long-term loyalty.
              </p>
              <ul className="list-unstyled">
                <li>✔ Social Media Marketing Strategy</li>
                <li>✔ Business Growth & Development</li>
                <li>✔ Market Research & Audience Analysis</li>
                <li>✔ Content Planning & Creative Design</li>
                <li>✔ Performance Tracking & Reporting</li>
                <li>✔ Targeted Paid Advertising Campaigns</li>
              </ul>
              <p className="mb-3">
                From small businesses to global brands, we deliver measurable
                results, helping you expand reach, increase engagement, and
                convert followers into loyal customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="smm-services-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <h2 className="fw-bold mb-3">
                ONE STOP SOLUTION FOR ALL YOUR SOCIAL MEDIA NEEDS
              </h2>
              <p className="mb-4">Social Media Marketing Services</p>

              <h4 className="fw-bold mt-3">Facebook Marketing Services</h4>
              <p>
                Harness Facebook’s power with our services. Reach a broad
                audience, forge connections, and strengthen your brand. Our
                strategies maximize your business’s capabilities on this
                influential platform.
              </p>

              <h4 className="fw-bold mt-3">Instagram Marketing Services</h4>
              <p>
                Elevate your brand on Instagram. Our tailored services create
                engaging content that resonates. We enhance your brand’s
                presence, leaving a lasting impression.
              </p>

              <h4 className="fw-bold mt-3">Twitter Marketing Services</h4>
              <p>
                Our content writing crafts high-quality material for digital
                marketing. Engaging articles and blogs align with your goals,
                expanding your online presence.
              </p>

              <h4 className="fw-bold mt-3">YouTube Marketing Services</h4>
              <p>
                Leverage video content with YouTube marketing. Engaging videos
                and strategic promotion accelerate growth through this dynamic
                platform.
              </p>

              <h4 className="fw-bold mt-3">LinkedIn Marketing Services</h4>
              <p>
                With our strategic LinkedIn services, forge connections and
                unlock opportunities. Showcase your business, engage peers, and
                attract clients for success.
              </p>
            </div>

            {/* Right Image */}
            <div className="col-lg-6" data-aos="fade-left">
              <img
                src="https://i.pinimg.com/736x/f2/54/1b/f2541b869057f12763d96437ddcb8cc4.jpg"
                alt="Social Media Marketing"
                className="img-fluid w-100 h-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="smm-steps-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <img
                src="https://lms-udemyprovider.lms.skillscaravan.com/asset-v1:Udemy+ude1045+ud_1145+type@asset+block@pngtree-social-media-marketing-strategy-concept-flat-design-png-image_2306283.jpg"
                alt="Social Media Marketing Steps"
                className="img-fluid  w-100 h-100"
              />
            </div>

            {/* Right Content */}
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="fw-bold mb-4">Social Media Marketing Steps</h2>

              <div className="smm-step mb-4">
                <h4>1. Strategy and Planning</h4>
                <p>
                  Begin by strategizing and planning your social media approach.
                  Define your goals, target audience, and messaging. Decide
                  which platforms are most suitable for your business.
                </p>
              </div>

              <div className="smm-step mb-4">
                <h4>2. Content Creation and Posting</h4>
                <p>
                  Create engaging content tailored to your audience and
                  platform. This includes posts, images, videos, and stories.
                  Schedule and post content regularly to keep your audience
                  engaged.
                </p>
              </div>

              <div className="smm-step mb-4">
                <h4>3. Engagement and Interaction</h4>
                <p>
                  Actively engage with your audience by responding to comments,
                  messages, and interactions. Encourage discussions, answer
                  queries, and build a community around your brand.
                </p>
              </div>

              <div className="smm-step mb-4">
                <h4>4. Analysis and Optimization</h4>
                <p>
                  Regularly analyze your social media performance. Look at
                  metrics like engagement, reach, and conversions. Use this data
                  to refine your strategy, optimize content, and improve results
                  over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="cta-section py-5 text-center text-white mb-4"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold cta-title">
            Boost Your Social Media Presence Today
          </h3>
          <p className="cta-subtitle mt-3">
            Let us help you engage your audience, grow your followers, and
            increase conversions with a tailored social media marketing
            strategy.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
