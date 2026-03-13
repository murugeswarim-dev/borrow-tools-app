function ToolCard({tool,onDelete,onEdit}){

return(

<div className="card">

<img src={tool.image}/>

<h3>{tool.name}</h3>

<p>Owner: {tool.owner}</p>

<p>Contact: {tool.contact}</p>

{onEdit && <button onClick={()=>onEdit(tool)}>Edit</button>}
{onDelete && <button onClick={()=>onDelete(tool.id)}>Delete</button>}

</div>

);

}

export default ToolCard;