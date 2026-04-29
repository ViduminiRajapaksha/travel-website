import PageHero from "../components/PageHero";

const highlights = [
    "Luxury stays across beach, hill country, and heritage regions",
    "Private journeys through Sigiriya, Kandy, Galle, and Ella",
    "Tailored escapes with comfort, scenery, and local character"
];

const About = () => {
    return (
        <>
            <PageHero
                title="About TravelGo"
                description="Premium travel planning for beach escapes, cultural journeys, and curated Sri Lankan adventures."
            />

            <section className="section">
                <div className="container split-panel">
                    <div className="info-box">
                        <h3>Discover the island</h3>
                        <p>
                            Sri Lanka offers a rare mix of golden beaches, tea country, wildlife parks, ancient cities,
                            and boutique hospitality within short travel distances. Each region reveals a different side
                            of the island, from heritage landmarks to serene coastal hideaways.
                        </p>
                    </div>
                    <div className="info-box">
                        <h3>Travel with intention</h3>
                        <p>
                            Whether you are looking for a scenic train journey, a cultural circuit, or a beach retreat,
                            our collection is designed to help you move through Sri Lanka with ease, comfort, and a sense
                            of discovery.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section section-soft">
                <div className="container split-panel">
                    <div className="info-box">
                        <h3>What we value</h3>
                        <p>
                            Thoughtful itineraries, comfortable stays, local insight, and a calm travel experience from
                            the first inspiration to the final day of the journey.
                        </p>
                    </div>
                    <div className="info-box">
                        <h3>Signature experiences</h3>
                        <ul className="detail-list">
                            {highlights.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
