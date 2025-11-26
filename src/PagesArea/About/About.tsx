import { useTitle } from "../../Utils/UseTitle";
import { Accordion } from "../../Components/LayoutArea/Accordion/Accordion"; // Import the custom Accordion component
// @ts-ignore
import "./About.css";

export function About(): JSX.Element {
    useTitle("About");

    return (
        <div className="About">
            <h1>About</h1>

            <Accordion title="Who We Are">
                <p>
                </p>
            </Accordion>

            <Accordion title="Our Mission">
                <p>
                </p>
            </Accordion>

            <Accordion title="Why Choose Us?">
                <ul>
                    <li><strong>Personalized Service:</strong> We belive in a....</li>
                    <li><strong>Trusted Expertise:</strong> Our team is...</li>
                    <li><strong>24/7 Support:</strong> Whether you need help during the...</li>
                </ul>
            </Accordion>

            <Accordion title="Our Destinations">
                <p>
                </p>
            </Accordion>
        </div>
    );
}
