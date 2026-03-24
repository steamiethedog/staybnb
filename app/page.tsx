import { categories, listings, stats, testimonials } from '@/data/listings';

function SearchChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="search-chip">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ListingCard({ listing }: { listing: (typeof listings)[number] }) {
  return (
    <article className="listing-card">
      <div className="listing-image" style={{ backgroundImage: `url(${listing.image})` }}>
        <div className="listing-topline">
          {listing.badge ? <span className="pill pill-solid">{listing.badge}</span> : <span />}
          {listing.superhost ? <span className="pill">Superhost</span> : null}
        </div>
      </div>
      <div className="listing-copy">
        <div className="row between start">
          <div>
            <h3>{listing.title}</h3>
            <p>{listing.location}</p>
          </div>
          <div className="rating">★ {listing.rating}</div>
        </div>
        <p className="muted">{listing.dates} · {listing.beds} beds · {listing.reviews} reviews</p>
        <div className="amenities">
          {listing.amenities.map((amenity) => (
            <span key={amenity} className="amenity">{amenity}</span>
          ))}
        </div>
        <div className="row between end price-row">
          <div>
            <strong>${listing.price}</strong>
            <span className="muted"> / night</span>
          </div>
          <button className="ghost-button">View stay</button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <nav className="top-nav">
          <div className="brand">staybnb</div>
          <div className="nav-links">
            <a href="#stays">Stays</a>
            <a href="#hosts">Hosts</a>
            <a href="#experience">Experience</a>
          </div>
          <button className="ghost-button">Sign in</button>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Airbnb-style luxury booking MVP</span>
            <h1>Find a stay that feels like the reason for the trip.</h1>
            <p>
              Discover design-forward homes, instant-book favourites, and memorable escapes — packaged in a polished, reviewable frontend built with Next.js.
            </p>

            <div className="search-panel">
              <SearchChip label="Where" value="Search destinations" />
              <SearchChip label="When" value="Add dates" />
              <SearchChip label="Who" value="2 guests" />
              <button className="search-button">Search</button>
            </div>

            <div className="stat-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo hero-photo-main" />
            <div className="hero-floating review-card">
              <span>Guest favorite</span>
              <strong>Lakeview A-frame</strong>
              <p>Booked 14 times this week</p>
            </div>
            <div className="hero-floating booking-card">
              <span>Total from</span>
              <strong>$1,156</strong>
              <p>incl. taxes for 4 nights</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-header">
          <div>
            <span className="eyebrow">Browse by vibe</span>
            <h2>Categories that make scrolling feel intentional.</h2>
          </div>
          <p className="section-note">A lightweight discovery rail inspired by Airbnb’s category-led browsing.</p>
        </div>
        <div className="category-row">
          {categories.map((category) => (
            <button key={category} className="category-chip">{category}</button>
          ))}
        </div>
      </section>

      <section className="section" id="stays">
        <div className="section-header">
          <div>
            <span className="eyebrow">Popular stays</span>
            <h2>Hand-picked homes with enough polish to demo confidently.</h2>
          </div>
          <button className="ghost-button">Explore all</button>
        </div>

        <div className="listings-grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="section split-section" id="hosts">
        <div className="host-panel">
          <span className="eyebrow">For hosts</span>
          <h2>Showcase trust, speed, and beautiful spaces without overcomplicating the MVP.</h2>
          <p>
            This concept includes the bones of an Airbnb-equivalent: destination discovery, listing presentation, social proof, pricing visibility, and a premium visual system ready for deeper booking flows.
          </p>
          <ul>
            <li>Responsive hero + search UX</li>
            <li>Reusable card system for stays</li>
            <li>Host persuasion and guest trust signals</li>
            <li>Ready to extend with auth, maps, and checkout</li>
          </ul>
        </div>

        <div className="booking-panel">
          <div className="mini-booking-card">
            <div className="row between start">
              <div>
                <strong>$289</strong>
                <span className="muted"> / night</span>
              </div>
              <div className="rating">★ 4.96</div>
            </div>
            <div className="booking-grid">
              <div>
                <span>Check-in</span>
                <strong>Apr 7</strong>
              </div>
              <div>
                <span>Checkout</span>
                <strong>Apr 12</strong>
              </div>
              <div>
                <span>Guests</span>
                <strong>2 adults</strong>
              </div>
              <div>
                <span>Policy</span>
                <strong>Free cancellation</strong>
              </div>
            </div>
            <button className="search-button wide">Reserve now</button>
            <div className="price-breakdown">
              <div className="row between"><span>4 nights</span><strong>$1,156</strong></div>
              <div className="row between"><span>Cleaning fee</span><strong>$95</strong></div>
              <div className="row between"><span>Service fee</span><strong>$89</strong></div>
              <div className="row between total"><span>Total</span><strong>$1,340</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-header">
          <div>
            <span className="eyebrow">Why it lands</span>
            <h2>A product demo should feel finished, not apologetic.</h2>
          </div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article key={item.author} className="testimonial-card">
              <p>“{item.quote}”</p>
              <strong>{item.author}</strong>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
