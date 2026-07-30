import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// // import { BrowserRouter } from "react-router-dom";
// import { Home } from "./Home.jx";
// import { About } from "./About.jsx";
// import { Contact } from "./Contact.jx";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
function Demo()
{
    return(
        <>
        <BrowserRouter >
        <nav>
<Link to="/Home">Home</Link> 

<Link to="/About">About</Link>
<Link to="/Contact">Contact</Link>

        </nav>
        <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/About" element={<About/>}/>
<Route path="/Contact" element={<Contact/>}/>
        </Routes>
        
        </BrowserRouter>
        
        
        </>
    )
}

export default Demo