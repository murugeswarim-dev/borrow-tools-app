import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/Api";

function Home() {

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    const user = await loginUser(username,password);

    if(!user){
      alert("Invalid login");
      return;
    }

    localStorage.setItem("username",user.username);
    localStorage.setItem("role",user.role);

    if(user.role === "admin"){
      navigate("/admin");
    } else {
      navigate("/tools");
    }

  };

  return(

    <div className="login-container">

      <h1>Borrow Tools!</h1>

      <input className="loginput"
        placeholder="Username"
        onChange={(e)=>setUsername(e.target.value)}
      />

      <input className="loginput"
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

    </div>

  );

}

export default Home;