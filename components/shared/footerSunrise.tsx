/**
 * Soft sunrise / aurora glow anchored to the bottom of the footer.
 * Only covers the lower ~30% of the footer so the card floats above it.
 * Instead of visible ribbons, this renders a few blurred ambient auras.
 */
export default function FooterSunrise() {
    return (
        <div className="footer-sunrise" aria-hidden="true">
            <div className="footer-sunrise-aura footer-sunrise-aura-left" />
            <div className="footer-sunrise-aura footer-sunrise-aura-center" />
            <div className="footer-sunrise-aura footer-sunrise-aura-right" />
            <div className="footer-sunrise-horizon" />
        </div>
    );
}
