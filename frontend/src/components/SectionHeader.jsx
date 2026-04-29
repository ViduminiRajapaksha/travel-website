const SectionHeader = ({ eyebrow, title, description, actions }) => {
    return (
        <div className="section-heading section-heading-row">
            <div className="section-heading-main">
                {eyebrow ? <span className="section-kicker">{eyebrow}</span> : null}
                <h2>{title}</h2>
            </div>
            <div className="section-heading-side">
                {description ? <p className="section-note">{description}</p> : null}
                {actions}
            </div>
        </div>
    );
};

export default SectionHeader;
