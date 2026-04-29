import { motion } from "framer-motion";

const PageHero = ({ eyebrow, title, description, align = "left", pageType = "default" }) => {
    const MotionDiv = motion.div;

    return (
        <section className={`page-hero page-hero-${align}`}>
            {title && pageType !== "auth" && (
                <div className="page-hero-bar">
                    <div>
                        <h1 className="page-hero-title-bar">{title}</h1>
                        {description && <p className="page-hero-description-bar">{description}</p>}
                    </div>
                </div>
            )}
            <div className="container page-hero-shell">
                <MotionDiv
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="page-hero-copy"
                >
                    {eyebrow ? <span className="section-kicker">{eyebrow}</span> : null}
                    {title && pageType === "auth" ? (
                        <h1 className="page-hero-title">{title}</h1>
                    ) : null}
                    {description && pageType === "auth" ? (
                        <p className="page-hero-summary">{description}</p>
                    ) : null}
                </MotionDiv>
            </div>
        </section>
    );
};

export default PageHero;
