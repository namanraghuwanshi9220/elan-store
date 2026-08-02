import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import "./AuthLayout.css";

export default function AuthLayout() {

    useEffect(() => {

        document.body.classList.add("elan-react-app");

        return () => {
            document.body.classList.remove("elan-react-app");
        };

    }, []);

    return (

        <main className="elan-auth-layout">

            <Outlet />

        </main>

    );

}