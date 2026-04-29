import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const faqItems = [
    {
        title: "How do I book a tour?",
        body: "Browse available tours, select your preferred date and traveler count, then proceed to payment. You'll receive confirmation once payment is complete."
    },
    {
        title: "What payment methods are accepted?",
        body: "We accept major credit cards, debit cards, and cash payments at our office. Online transactions are secured with encryption."
    },
    {
        title: "Can I modify or cancel my booking?",
        body: "Yes, you can request changes or cancellation up to 48 hours before travel date. Contact support for assistance with modifications."
    },
    {
        title: "Do tours include reviews and ratings?",
        body: "Yes. Selected journeys include traveler ratings and guest impressions to help you choose with confidence."
    }
];

const travelTips = [
    {
        title: "Best seasons to explore",
        tips: [
            "Plan the south and west coast between December and April for sunnier beach weather.",
            "Choose the east coast between May and September for calmer seas and clearer skies.",
            "Pack a light layer for Ella, Nuwara Eliya, and other hill country stops."
        ]
    },
    {
        title: "Planning a smoother itinerary",
        tips: [
            "Combine Sigiriya, Kandy, and Ella for a balanced cultural and scenic route.",
            "Leave time between long-distance transfers so the trip feels relaxed rather than rushed.",
            "Balance active sightseeing days with quieter beach or hill country stays."
        ]
    },
    {
        title: "Before you confirm a booking",
        tips: [
            "Check traveler count, pricing, and inclusions on the tour details page.",
            "Read traveler reviews and ratings before booking premium or long-duration packages.",
            "Keep your profile email up to date so support can reach you quickly."
        ]
    },
    {
        title: "Packing essentials",
        tips: [
            "Light clothing for tropical climate, plus one warm layer for hill country",
            "Comfortable walking shoes for temple visits and city tours",
            "Sunscreen, hat, and sunglasses for beach activities",
            "Small backpack for day trips and water bottle"
        ]
    },
    {
        title: "Health & Safety",
        tips: [
            "Carry copies of important documents",
            "Basic first aid kit for minor injuries"
        ]
    }
];

const Faq = () => {
    return (
        <>
            <PageHero
                title="FAQ & Travel Tips"
                description="Find answers to common questions and helpful travel tips for your Sri Lanka journey."
            />

            <section className="section">
                <div className="container">
                    <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Frequently Asked Questions(FAQ)</h3>
                    <div className="faq-grid">
                        {faqItems.map((item) => (
                            <article key={item.title} className="faq-card">
                                <h3>{item.title}</h3>
                                <p>{item.body}</p>
                            </article>
                        ))}
                    </div>
                    
                    <h3 style={{ textAlign: 'center', margin: '2rem 0' }}>Travel Tips & Advice</h3>
                    <div className="tips-grid">
                        {travelTips.map((section) => (
                            <article key={section.title} className="info-box">
                                <h3>{section.title}</h3>
                                <ul className="detail-list">
                                    {section.tips.map((tip) => (
                                        <li key={tip}>{tip}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="info-box" style={{ textAlign: 'center', padding: '2rem' }}>
                        <h3>Didn't find your answer?</h3>
                        <p style={{ marginBottom: '1rem' }}>Can't find what you're looking for? We're here to help!</p>
                        <Link to="/contact" className="btn">
                            Contact Us ➡️
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Faq;
