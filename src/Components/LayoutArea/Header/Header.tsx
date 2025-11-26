import { Menu } from "../Menu/Menu";
import "./Header.css"

export function Header(): JSX.Element {

    return (
        <div className="Header">
            <div className="header-center">
                <Menu />
            </div>
            <div className="header-right">
            </div>
        </div>
    );
}
