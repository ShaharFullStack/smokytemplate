import { useEffect } from "react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { notify } from "../../Utils/Notify";
import { useTitle } from "../../Utils/UseTitle";
// Models
import { UserModel } from "../../Models/UserModel";
import { AppState } from "../../Redux/Store";
import "./Home.css";

export function Home(): JSX.Element {
    useTitle("Home Page");

    const navigate = useNavigate();
    const user = useSelector<AppState, UserModel | null>(state => state.user);
    // Function to handle both notification and navigation
    function handleChoose(path: string, message: string): void {
        notify.success(message);
        setTimeout(() => navigate(path), 500); // Adding a small delay for better UX
    }

    useEffect(() => {
        // Set a timeout to replace the GIF after 1.5 seconds
        const timer = setTimeout(() => {
        }, 1500);

        // Cleanup timer on component unmount
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="Home">
            {user && (
                <div className="userGreet">
                    {user.roleId === 1 ? (
                        <>Hello {user.firstName}, welcome to your admin panel.</>
                    ) : (
                        <>Hello {user.firstName}, this is your user menu.</>
                    )}
                </div>
            )}
            <div className="homeLinks">
                <div className="link-div" onClick={() => handleChoose("/home", "You are already on Home")}>
                    <h2>Home</h2>
                    <NavLink to="/home"></NavLink>
                </div>
                <div className="link-div" onClick={() => handleChoose("/about", "Redirecting to About")}>
                    <h2>About</h2>
                    <NavLink to="/about"></NavLink>
                </div>
                <div className="link-div" onClick={() => handleChoose("/contact-us", "Redirecting to Contact Us")}>
                    <h2>Contact Us</h2>
                    <NavLink to="/contact-us"></NavLink>
                </div>
            </div>
            <div className="home-logo">

            </div>
        </div>
    );
}
