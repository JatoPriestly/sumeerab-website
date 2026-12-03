function RegistrationDate() {
  return <time dateTime="2022-11-24">24 November 2022</time>;
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="/assets/kaduna-farm.webp"
        alt=""
        width={1600}
        height={900}
        fetchPriority="high"
      />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Agriculture &amp; trade in Nigeria</p>
          <h1 id="hero-title">
            <span>Rooted in agriculture.</span>{" "}
            <em>Connected by trade.</em>
          </h1>
          <p>Based in Kaduna, Nigeria, we work in farming, produce processing, agricultural supplies and general trade.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Explore our services</a>
            <a className="text-link" href="#about">Meet Sumeerab</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="credentials" aria-label="Company at a glance">
      <ul className="container credentials-inner" role="list">
        <li className="credential">
          <span className="credential-icon" aria-hidden="true">
            <span className="icon icon-pin" />
          </span>
          <div>
            <p className="credential-label">Based in</p>
            <p className="credential-value">Kaduna, Nigeria</p>
          </div>
        </li>
        <li className="credential">
          <span className="credential-icon" aria-hidden="true">
            <span className="icon icon-certificate" />
          </span>
          <div>
            <p className="credential-label">CAC business registration</p>
            <p className="credential-value">BN 3805714</p>
          </div>
        </li>
        <li className="credential">
          <span className="credential-icon" aria-hidden="true">
            <span className="icon icon-calendar" />
          </span>
          <div>
            <p className="credential-label">Date registered</p>
            <p className="credential-value"><RegistrationDate /></p>
          </div>
        </li>
      </ul>
    </section>
  );
}

export function Services() {
  return (
    <section className="services section" id="services" aria-labelledby="services-title" tabIndex={-1}>
      <div className="container">
        <div className="services-header">
          <p className="eyebrow">What we do</p>
          <h2 className="section-title" id="services-title">From the farm to the market.</h2>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="service-icon" aria-hidden="true">
              <span className="icon icon-seed"><span /></span>
            </span>
            <h3>Crop &amp; animal farming</h3>
            <p>Growing crops and raising livestock for agricultural production.</p>
          </article>
          <article className="service-card">
            <span className="service-icon" aria-hidden="true">
              <span className="icon icon-box" />
            </span>
            <h3>Produce processing &amp; sales</h3>
            <p>Processing and selling agricultural produce, alongside farm tools and related products.</p>
          </article>
          <article className="service-card">
            <span className="service-icon" aria-hidden="true">
              <span className="icon icon-trade" />
            </span>
            <h3>General merchandise &amp; trading</h3>
            <p>Buying and selling general goods beyond our agricultural business.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">About Sumeerab</p>
          <h2 className="section-title" id="about-title">A Nigerian business based in Kaduna.</h2>
          <p className="section-copy">SUMEERAB INTEGRATED SERVICES brings farming, produce processing and trade together under one registered business name.</p>
          <p className="section-copy">
            Nigeria’s Corporate Affairs Commission registered our business name on{" "}
            <RegistrationDate /> under registration number <strong>3805714</strong>.
          </p>
          <a className="text-link" href="#contact">Find our office in Kaduna</a>
        </div>
        <div className="about-media">
          <img
            className="about-image"
            src="/assets/produce-harvest.webp"
            alt="Freshly harvested produce in a wooden crate"
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="enquiries section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container enquiries-inner">
        <div className="enquiries-copy">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title" id="contact-title">Visit us in Kaduna.</h2>
          <p className="section-copy">For enquiries about produce, agricultural tools or general trade, find us at our registered business address.</p>
        </div>
        <div className="enquiry-card">
          <div className="enquiry-detail">
            <span className="credential-icon" aria-hidden="true">
              <span className="icon icon-pin" />
            </span>
            <div>
              <h3>Registered business address</h3>
              <address id="business-address">
                Shop 4, Data Spectrum, 3rd Floor<br />
                NNDC Mall, Muhammad Buhari Way<br />
                Kaduna, Kaduna State, Nigeria
              </address>
            </div>
          </div>
          <div className="enquiry-actions">
            <a
              className="button button-primary"
              href="https://www.google.com/maps/search/?api=1&amp;query=NNDC%20Mall%2C%20Muhammad%20Buhari%20Way%2C%20Kaduna%2C%20Nigeria"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
