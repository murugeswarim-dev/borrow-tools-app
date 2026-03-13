import { useState } from "react";
import Navbar from "../components/Navbar";
import { addTool } from "../api/Api";

function AddTool(){

const [image,setImage] = useState("");
const [name,setName] = useState("");
const [contact,setContact] = useState("");

const owner = localStorage.getItem("username");

const handleAdd = async () =>{

await addTool({
image,
name,
owner,
contact
});

alert("Tool Added");

};

return(

<>
<Navbar/>

<div className="form">

<h2>Add Tool</h2>

<input className="addinput" placeholder="Image URL" onChange={(e)=>setImage(e.target.value)} />

<input className="addinput" placeholder="Tool Name" onChange={(e)=>setName(e.target.value)} />

<input className="addinput" placeholder="Contact" onChange={(e)=>setContact(e.target.value)} />

<button onClick={handleAdd}>Add Tool</button>

</div>

</>

);

}

export default AddTool;