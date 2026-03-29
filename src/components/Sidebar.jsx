
export default function Sidebar(){
return(
<div className="w-64 bg-white border-r min-h-screen p-4">
<h2 className="font-bold mb-6">Workspace</h2>
<ul className="space-y-3">
<li className="cursor-pointer">Agents</li>
<li>AI Models</li>
<li>Library</li>
<li className="bg-indigo-100 text-indigo-600 p-2 rounded font-semibold">Knowledge Base</li>
<li>Published</li>
<li>Machines</li>
<li>Queues</li>
</ul>
</div>
)
}
