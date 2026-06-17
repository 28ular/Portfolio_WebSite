import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Main } from "./components/Main.jsx";
import {Services} from "./components/Services.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {

    useEffect(() => {
        AOS.init({

        })
    }, [])
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <Main />
            <Services/>
            <Footer />
        </div>
    );
}

export default App;