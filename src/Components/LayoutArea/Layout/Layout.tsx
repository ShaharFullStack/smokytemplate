import Smoke from "../../Smoke/Smoke";
import { Copyrights } from "../Copyrights/Copyrights";
import { Header } from "../Header/Header";
import { Routing } from "../Routing/Routing";
// @ts-ignore
import "./Layout.css";

export function Layout(): JSX.Element {
    return (
        <div className="Layout">
            <Smoke />

            <Header />
            <main className="layout-main">
                <div className="main-content-wrapper">
                    <Routing />
                </div>
            </main>
            <footer className="layout-footer">
                <Copyrights />
            </footer>
        </div>
    );
}