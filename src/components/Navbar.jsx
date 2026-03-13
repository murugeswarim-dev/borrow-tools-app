import { Link,useNavigate } from "react-router-dom";

function Navbar(){

const navigate = useNavigate();
const role = localStorage.getItem("role");

const logout = ()=>{

localStorage.clear();
navigate("/");

};

return(

<div className="navbar">

<h2>Borrow Tools</h2>

<div>

<Link to="/tools">Tools</Link>

<Link to="/add">Add Tools</Link>

{role === "admin" && <Link to="/admin">Admin</Link>}

<button className="logout" onClick={logout}>Logout</button>

</div>

</div>

);

}

export default Navbar;