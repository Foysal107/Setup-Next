import Food from "./foot/page";
import Navbar from "./navbar/page";

export default function RootLayout({ children }) {
   return(
    <div>
        <Navbar></Navbar>
        <div>{children}</div>
        <Food></Food>
    </div>
   )



    }