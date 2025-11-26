import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { About } from "../../../PagesArea/About/About";
import { ContactUs } from "../../../PagesArea/ContactUs/ContactUs";
import { Home } from "../../../PagesArea/Home/Home";
// @ts-ignore
import { Page404 } from "../Page404/Page404";
import "./Routing.css";

export function Routing(): React.ReactElement {

    return (
        <div className="Routing">
            <Routes>
                <Route path="/" element={<Navigate to="/home" />} />
                <Route path="/home" element={<Home />} />


                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="/about" element={<About />} />
                {/* Admin-specific routes */}

                <Route path="*" element={<Page404 />} />
            </Routes>
        </div>
    );
}
