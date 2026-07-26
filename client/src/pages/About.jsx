import { TEAM } from '../data/data';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

const VALUES = [
  { icon: 'fa-leaf', title: 'Sustainability', desc: 'We partner only with eco-certified lodges and enforce strict low-impact protocols.' },
  { icon: 'fa-handshake', title: 'Community', desc: '10% of every booking goes directly to community education and conservation funds.' },
  { icon: 'fa-star', title: 'Excellence', desc: 'We maintain a 4.9/5 rating across 3,000+ reviews through relentless attention to detail.' },
  { icon: 'fa-shield-alt', title: 'Safety', desc: 'IATA-certified, fully insured, with 24/7 on-ground emergency support across all destinations.' },
  { icon: 'fa-heart', title: 'Passion', desc: 'Every member of our team is an Africa enthusiast with first-hand experience in the field.' },
  { icon: 'fa-globe-africa', title: 'Authenticity', desc: 'No tourist traps. We connect you with the real Africa — raw, wild and life-changing.' }
];

export default function About() {
  return (
    <>
      <PageHero title="About Afri-Tours" subtitle="15 years of extraordinary African adventures, rooted in passion and purpose." />
      <div className="about-section">
        <div className="about-grid">
          <div>
            <p className="section-eyebrow">OUR STORY</p>
            <h2>Born from a love of Africa</h2>
            <p>
              Afri-Tours was founded in 2010 by Amara Waweru, a Nairobi-born guide who grew up tracking wildlife in
              the Masai Mara. After years leading international expeditions, Amara believed Africa deserved a tour
              operator as authentic as the continent itself.
            </p>
            <p>
              What started as a one-woman operation arranging small-group safaris has grown into a team of 45
              passionate specialists, naturalists and cultural ambassadors, covering 28 African nations.
            </p>
            <p>
              We believe travel should leave both the traveller and the destination better than before. Every tour
              we run contributes to local conservation funds and community development projects.
            </p>
            <p className="section-eyebrow" style={{ marginTop: 32 }}>OUR MISSION</p>
            <h2>Travel that transforms</h2>
            <p>
              To connect travellers with the authentic soul of Africa — its wildlife, its cultures, its landscapes —
              while ensuring the communities and ecosystems we visit thrive for generations to come.
            </p>
          </div>
          <div>
            <p className="section-eyebrow">OUR VALUES</p>
            <h2>What drives us</h2>
            <div className="values-grid">
              {VALUES.map((v) => (
                <div className="value-card" key={v.title}>
                  <i className={`fas ${v.icon}`}></i>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 72 }}>
          <p className="section-eyebrow" style={{ textAlign: 'center' }}>MEET THE TEAM</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', textAlign: 'center', marginBottom: 36 }}>
            The people behind your journey
          </h2>
          <div className="team-grid">
            {TEAM.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-avatar" style={{ background: member.gradient }}>
                  <i className="fas fa-user"></i>
                </div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-stats">
          <div><span className="about-stat-num">12K+</span><p>Happy Travellers</p></div>
          <div><span className="about-stat-num">28</span><p>Countries</p></div>
          <div><span className="about-stat-num">150+</span><p>Tour Packages</p></div>
          <div><span className="about-stat-num">4.9/5</span><p>Average Rating</p></div>
        </div>
      </div>
      <BookBanner />
    </>
  );
}
