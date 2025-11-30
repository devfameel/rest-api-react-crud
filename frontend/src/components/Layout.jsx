import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
function Layout()
{
    return(
       <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
    <Navbar/>
       <main style={{ 
        flex: 1,           
        padding: "2rem",
        marginTop: "80px"   
      }}>
    <Outlet/>
    </main>
    <Footer/>
    </div>
    )
}
export default Layout;
