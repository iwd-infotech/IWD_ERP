import { Outlet } from "react-router-dom";
import Footers from "../ui/Footers";
import Headers from "../ui/Headers";

function Applayout() {
    return ( 
        <>
        <Headers/>
        <Outlet></Outlet>

        <Footers/>
        </>
     );
}

export default Applayout;