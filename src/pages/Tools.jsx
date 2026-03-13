import { useEffect,useState } from "react";
import Navbar from "../components/Navbar";
import ToolCard from "../components/ToolCard";
import { getTools } from "../api/Api";

function Tools(){

const [tools,setTools] = useState([]);
const [search,setSearch] = useState("");

useEffect(()=>{

loadTools();

},[]);

const loadTools = async () =>{

const data = await getTools();
setTools(data);

};

const filtered = tools.filter(tool =>
tool.name.toLowerCase().includes(search.toLowerCase())
);

return(

<>
<Navbar/>

<div className="container">

<h1>Tools</h1>

<input className="searchbtn"
placeholder="Search tools"
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="grid">

{filtered.map(tool=>(
<ToolCard key={tool.id} tool={tool}/>
))}

</div>

</div>

</>

);

}

export default Tools;