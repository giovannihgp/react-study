import { Outlet } from "react-router";
import Header from "../core/header";
import MainContent from "../core/main-content";
import Footer from "../core/footer";

export default function LayoutMain() {
    return (
        <>
            <Header />

            <MainContent className="mt-4 md:mt-8">
                <Outlet />
            </MainContent>

            <Footer />
        </>
    );
}