
import { useState, useEffect } from "react";
import "./App.css";

const faqs = [
  {
    question: "Where is the project located?",
    answer: "The residential plot project is located in Aliganj, Lucknow."
  },
  {
    question: "What plot sizes are available?",
    answer: "Please contact our team for currently available plot sizes."
  },
  {
    question:"How can I enquire about a plot?",
    answer: "Fill out the enquiry form and our team will contact you."
  }
];

function App() {

  const [phone,setPhone]=useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
  
    const formData = new FormData(e.target);
  
    const enquiryData = Object.fromEntries(formData.entries());
  
    console.log("Enquiry Data:", enquiryData);
  
    alert("Thank you! Your enquiry has been submitted.");
  };
  const [trackingData, setTrackingData] = useState({});

useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  setTrackingData({
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
    fbclid: params.get("fbclid") || ""
  });
}, []);
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ALIGANJ.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#location">Location</a>
        </div>

        <a href="#enquiry" className="nav-btn">
          Enquire Now
        </a>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">

        <div className="hero-content">

          <p className="tagline">
            YOUR FUTURE STARTS HERE
          </p>

          <h1>
            Find Your Perfect Plot in Aliganj, Lucknow
          </h1>

          <p className="description">
            Invest in a location that brings comfort,
            convenience and opportunity together.
          </p>

          <h2 className="price">
            Plots Starting at 10 LAKHS
          </h2>

          <a href="#enquiry" className="enquire-btn">
            Explore Plots →
          </a>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900"
            alt="Modern residential property"
          />
        </div>

      </section>


{/* Project Highlights */}
<section id="about" className="highlights-section">

<div className="section-heading">
  <p className="tagline">WHY CHOOSE US</p>
  <h2>A Place to Build Your Future</h2>
  <p>
    Explore the advantages of owning a residential
    plot in Aliganj, Lucknow.
  </p>
</div>

<div className="highlights">

  <div className="highlight-card">
    <span className="card-number">01</span>
    <h3>Prime Location</h3>
    <p>
      Explore the location and its connectivity
      to important areas of Lucknow.
    </p>
  </div>

  <div className="highlight-card">
    <span className="card-number">02</span>
    <h3>Plot Options</h3>
    <p>
      Discover available plot sizes and
      choose an option that suits your needs.
    </p>
  </div>

  <div className="highlight-card">
    <span className="card-number">03</span>
    <h3>Future Potential</h3>
    <p>
      Find a space where you can plan
      and build your future home.
    </p>
  </div>

</div>

</section>



{/* Location Section */}
<section id="location" className="location-section">

  <div className="location-content">

    <p className="tagline">THE RIGHT LOCATION</p>

    <h2>
      Experience Aliganj, Lucknow
    </h2>

    <p>
      Discover a residential address in Aliganj,
      one of Lucknow's established neighbourhoods.
      Explore the surrounding facilities and
      connectivity before choosing your plot.
    </p>

    <a
      href="https://www.google.com/maps/search/?api=1&query=Aliganj+Lucknow"
      target="_blank"
      rel="noreferrer"
      className="location-btn"
    >
      Explore Location →
    </a>

  </div>

  <div className="location-map">
    <iframe
      title="Aliganj Lucknow map"
      src="https://maps.google.com/maps?q=Aliganj%20Lucknow&t=&z=13&ie=UTF8&iwloc=&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>

</section>
<section className = "faq-question " id="faq">
<h1>Frequently asked question</h1>


<section className="faq-section" id="faq">

  
  <div className="faq-list">
    {faqs.map((faq, index) => (
      <details key={index} className="faq-item">
        <summary>{faq.question}</summary>
        <p>{faq.answer}</p>
      </details>
    ))}
  </div>

</section>
  </section>


{/* Enquiry Section */}
<section className="enquiry-section" id="enquiry">

  <div className="enquiry-content">
    <p className="tagline">LET'S CONNECT</p>
    <h2>Interested in a Plot?</h2>
    <p>Share your details and our team will get in touch.</p>
  </div>

  <form className="enquiry-form" onSubmit={handleSubmit}>

    <div className="form-group">
      <label htmlFor="name">Full Name</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Enter your full name"
        required
      />
    </div>
    <div className="form-group">
  <label htmlFor="phone">Phone Number</label>
  <input
  type="tel"
  id="phone"
  name="phone"
  placeholder="Enter 10-digit mobile number"
  value={phone}
  onChange={(e) =>
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
  }
  inputMode="numeric"
  pattern="[6-9][0-9]{9}"
  maxLength={10}
  title="Enter a valid 10-digit Indian mobile number"
  required
/>
</div>
<div className="form-group">
  <label htmlFor="budget">Your Budget</label>
  <input
    type="number"
    id="budget"
    name="budget"
    placeholder="Enter your budget"
    min="1"
    step="1"
    required
  />
</div>
<input type="hidden" name="utm_source" value={trackingData.utm_source || ""} />
<input type="hidden" name="utm_medium" value={trackingData.utm_medium || ""} />
<input type="hidden" name="utm_campaign" value={trackingData.utm_campaign || ""} />
<input type="hidden" name="utm_term" value={trackingData.utm_term || ""} />
<input type="hidden" name="utm_content" value={trackingData.utm_content || ""} />
<input type="hidden" name="fbclid" value={trackingData.fbclid || ""} />
<button type="submit" className="submit-btn">
  Submit Enquiry →
</button>
  </form>

</section>


    </div>
  );
}

export default App;
