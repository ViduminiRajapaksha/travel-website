import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";

const destinations = [
    { name: "Sigiriya", label: "Heritage Escape", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sigiriya%20Rock%20fortress.jpg" },
    { name: "Ella", label: "Hill Country", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ella%20Nine%20Arch%20Bridge%20Sri%20Lanka.jpg" },
    { name: "Mirissa", label: "Beach Escape", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" }
];

const topTours = [
    { title: "Luxury South Coast Journey", detail: "Boutique stays, whale watching, and sunset dining." },
    { title: "Cultural Triangle Discovery", detail: "Sigiriya, Dambulla, and Kandy in one premium itinerary." },
    { title: "Tea Trails And Highlands", detail: "Ella rail views, tea estates, and scenic mountain stays." }
];

const faqs = [
    { q: "Can I manage bookings online?", a: "Yes. Logged-in users can review their booking history, status, and account information from the dashboard." },
    { q: "Do tours support different travel styles?", a: "TravelGo is designed for beach escapes, cultural journeys, luxury stays, and curated adventure tours." },
    { q: "Is the website mobile friendly?", a: "Yes. The interface has been tuned for mobile, tablet, and desktop booking experiences." }
];

const Home = () => {
    return (
        <>
            <Hero />

            <section className="section">
                <div className="container">
                    <SectionHeader
                        eyebrow="Popular Destinations"
                        title="Handpicked Sri Lankan destinations for premium travel experiences"
                        description="Explore iconic places across the island, from cultural landmarks to coastal escapes."
                    />

                    <div className="grid-3 showcase-grid">
                        {destinations.map((item) => (
                            <article key={item.name} className="showcase-card">
                                <img src={item.image} alt={item.name} className="showcase-image" />
                                <div className="showcase-overlay">
                                    <p className="showcase-meta">{item.label}</p>
                                    <h3>{item.name}</h3>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-soft">
                <div className="container">
                    <SectionHeader
                        eyebrow="Top Tours"
                        title="Popular itineraries designed for travelers who want comfort and clarity"
                        description="Curated journeys built around scenery, comfort, and memorable local experiences."
                    />

                    <div className="grid-3">
                        {topTours.map((tour) => (
                            <article key={tour.title} className="info-box feature-card">
                                <h3>{tour.title}</h3>
                                <p>{tour.detail}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <SectionHeader
                        eyebrow="Frequently Asked Questions"
                        title="Everything travelers need before they book"
                        description="Useful answers to help you plan with confidence before your journey begins."
                    />

                    <div className="faq-grid">
                        {faqs.map((item) => (
                            <article key={item.q} className="faq-card">
                                <h3>{item.q}</h3>
                                <p>{item.a}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
