const projects = ["Sarvottam Galactic City", "Upcoming Sarvottam Smart City – Moradabad", "Sarvottam Atmosphere – Rishikesh", "Sarvottam City Centre"];

export default function Home() {
  return (
    <main>
      <div className="announcement">A WORLD OF OPPORTUNITY AWAITS <span>✦</span> THE CHANNEL PARTNER REWARDS PROGRAMME</div>
      <header className="header wrap">
        <a href="#top" className="brand" aria-label="Sarvottam World home"><span className="brand-mark">S</span><span>SARVOTTAM<small>W O R L D</small></span></a>
        <nav aria-label="Main navigation"><a href="#schemes">The schemes</a><a href="#loyalty">Loyalty rewards</a><a href="#requirements">Booking requirements</a></nav>
        <a className="header-link" href="#schemes">Explore rewards <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content wrap">
          <div className="eyebrow light"><span /> AN EXCLUSIVE CHANNEL PARTNER INITIATIVE</div>
          <p className="hero-kicker">THE OPPORTUNITY OF A LIFETIME</p>
          <h1>Abhi nahi<br /><em>to kabhi nahi.</em></h1>
          <p className="hero-copy">Bigger opportunities. Extraordinary rewards. This is your moment to sell more, earn more, and grow together.</p>
          <div className="hero-actions"><a className="button button-gold" href="#schemes">Discover the schemes <span>↗</span></a><a className="text-link" href="#loyalty">See what you can earn <span>→</span></a></div>
          <div className="hero-bottom"><span>THE SARVOTTAM WORLD REWARD BONANZA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-side">A NEW WORLD OF REWARDS &nbsp; / &nbsp; 01—04</div>
      </section>

      <section className="intro wrap" id="schemes">
        <div><div className="eyebrow"><span /> MADE FOR OUR PARTNERS</div><h2>Your ambition deserves<br /><em>more.</em></h2></div>
        <div className="intro-copy"><p>Dear Channel Partners,</p><p>We believe every milestone is worth celebrating. Introducing a world of assured benefits, international trips and extraordinary rewards, created to match your ambition.</p><a className="inline-link" href="#offers">EXPLORE YOUR OPPORTUNITIES <span>↘</span></a></div>
      </section>
      <div className="stats wrap"><div><strong>04</strong><span>EXCLUSIVE SCHEMES</span></div><div><strong>₹3 lakh</strong><span>BENEFIT PER ELIGIBLE UNIT</span></div><div><strong>Dubai</strong><span>INTERNATIONAL TRIPS</span></div><div><strong>4%</strong><span>MAX. ADDITIONAL INCENTIVE</span></div></div>

      <section className="offers section-pad" id="offers"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> THE REWARDS COLLECTION</div><h2>Four ways to<br /><em>go further.</em></h2></div><p>Every sale is a step towards something extraordinary. Find the opportunity that moves you.</p></div>
        <div className="offer-grid">
          <article className="offer-card studio"><div className="card-top"><span>SCHEME 01</span><span>↗</span></div><div className="card-content"><p className="card-label">THE JAINX STUDIO SPECIAL</p><h3>Make every<br />sale count.</h3><p>Exclusive rewards on JainX Studio sales.</p><div className="card-rule"/><div className="card-benefit"><strong>₹3,00,000</strong><span>FLAT BENEFIT ON EVERY ELIGIBLE UNIT SALE</span></div><div className="card-benefit"><strong>Dubai trip</strong><span>ON EVERY 5 ELIGIBLE SALES*</span></div><small>*Subject to multiples of 2 units as per scheme conditions.</small></div></article>
          <article className="offer-card projects"><div className="card-top"><span>SCHEME 02</span><span>↗</span></div><div className="card-content"><p className="card-label">MULTI-PROJECT SALES INCENTIVE</p><h3>More projects.<br />More possibilities.</h3><p>Earn a <b>7.5% sales incentive</b> along with a Dubai trip on sales across our featured projects.</p><div className="project-list">{projects.map((project, index) => <div key={project}><span>0{index + 1}</span>{project}<span>↗</span></div>)}</div></div></article>
        </div>
      </div></section>

      <section className="loyalty section-pad" id="loyalty"><div className="wrap loyalty-grid"><div><div className="eyebrow light"><span /> SCHEME 03 &nbsp; / &nbsp; SARVOTTAM LOYALTY PROGRAM</div><h2>Loyalty has<br /><em>its rewards.</em></h2><p className="loyalty-copy">For the partners who dream bigger with us. Unlock annual incentives over and above the benefits of Schemes 01 and 02.</p><a className="button button-outline" href="#requirements">View booking requirements <span>↗</span></a></div><div className="slabs"><p>ANNUAL SALES-BASED REWARDS <span>↗</span></p><div><span>ON ₹5 CRORE SALES</span><strong>0.5% <small>additional incentive</small></strong></div><div><span>AS YOUR SALES GROW</span><strong>Progressive <small>additional incentive slabs</small></strong></div><div><span>UP TO ₹250 CRORE SALES</span><strong>4% <small>additional incentive</small></strong></div><div className="defender"><span>THE ULTIMATE MILESTONE</span><strong>+ a Defender car.</strong></div></div></div></section>

      <section className="executive section-pad wrap"><div className="executive-image"><div className="image-caption">FOR THE PEOPLE BEHIND EVERY MILESTONE <span>✦</span></div></div><div className="executive-copy"><div className="eyebrow"><span /> SCHEME 04 &nbsp; / &nbsp; SALES EXECUTIVE REWARDS</div><h2>Great performance.<br /><em>Greater rewards.</em></h2><p>To the sales executives who make it happen: your dedication deserves a celebration of its own. Our annual mega reward programme puts extraordinary prizes within reach.</p><div className="prizes"><div><strong>03</strong><span>LUXURY CARS<br />TO BE WON</span></div><div><strong>15</strong><span>ROYAL ENFIELD MOTORCYCLES<br />TO BE WON</span></div></div><p className="fine-print">A chance to win, because your next milestone could be unforgettable.</p></div></section>

      <section className="requirements" id="requirements"><div className="wrap requirements-grid"><div><div className="eyebrow"><span /> THE ESSENTIALS</div><h2>Before you<br /><em>get started.</em></h2><p>Simple steps to keep every booking transparent and eligible.</p></div><div className="requirements-list"><div><span>01</span><p><strong>PAN Card</strong><br />Mandatory with every booking.</p><span>↗</span></div><div><span>02</span><p><strong>Valid ID proof</strong><br />Submit with every booking form.</p><span>↗</span></div><div><span>03</span><p><strong>Scheme terms</strong><br />All bookings must comply with applicable terms and conditions.</p><span>↗</span></div></div></div></section>
      <section className="closing"><div className="wrap"><div className="eyebrow light"><span /> YOUR MOMENT IS NOW</div><h2>Why wait?<br /><em>Abhi nahi to kabhi nahi.</em></h2><p>Let’s make this a landmark year of success, sales and celebrations.</p><a className="button button-gold" href="#top">Back to the top <span>↑</span></a></div></section>
      <footer><div className="wrap footer-inner"><a href="#top" className="brand footer-brand"><span className="brand-mark">S</span><span>SARVOTTAM<small>W O R L D</small></span></a><p>Sell more. Earn more. Grow together.</p><span>© SARVOTTAM WORLD &nbsp; | &nbsp; ALL RIGHTS RESERVED</span></div></footer>
    </main>
  );
}
