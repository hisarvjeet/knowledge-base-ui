
export default function Card({click}){
return(
<div 
onClick={click}
className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer transition">
<h3 className="font-semibold">Test</h3>
<p className="text-gray-500 text-sm">
Lorem ipsum dummy text
</p>
<div className="text-xs mt-4 text-gray-400">
Created On: 14/07/2025
</div>
</div>
)
}
