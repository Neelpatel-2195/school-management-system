import Header from "../Layouts/Header";
import Footer from "../Layouts/Footer";
import { Outlet } from "react-router-dom";

function MainLayout() {


    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}

export default MainLayout;