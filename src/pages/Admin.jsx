import { useEffect,useState } from "react";
import Navbar from "../components/Navbar";
import ToolCard from "../components/ToolCard";
import { getTools,deleteTool,updateTool } from "../api/Api";

function Admin(){

const [tools,setTools] = useState([]);

useEffect(()=>{
loadTools();
},[]);

const loadTools = async () =>{

const data = await getTools();
setTools(data);

};

const handleDelete = async (id) =>{

await deleteTool(id);
loadTools();

};

const handleEdit = async (tool) =>{

const newName = prompt("Enter new tool name",tool.name);

await updateTool(tool.id,{
...tool,
name:newName
});

loadTools();

};

return(

<>
<Navbar/>

<div className="grid">

{tools.map(tool=>(
<ToolCard
key={tool.id}
tool={tool}
onDelete={handleDelete}
onEdit={handleEdit}
/>
))}

</div>

</>

);

}

export default Admin;