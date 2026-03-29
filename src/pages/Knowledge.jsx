
import {useState} from 'react'
import Card from '../components/Card'
import CreateModal from '../components/CreateModal'
import ComingSoon from '../components/ComingSoon'

export default function Knowledge(){
const[open,setOpen]=useState(false)
const[coming,setComing]=useState(false)

return(
<div className="p-6">
<div className="flex justify-between mb-4">
<h2 className="text-xl font-semibold">Knowledge Base</h2>
<button 
onClick={()=>setOpen(true)}
className="bg-indigo-600 text-white px-4 py-2 rounded">
+ Create New
</button>
</div>

<div className="grid grid-cols-3 gap-4">
{[1,2,3,4,5,6].map(i=>
<Card key={i} click={()=>setComing(true)}/>
)}
</div>

{open && <CreateModal setOpen={setOpen}/>}
{coming && <ComingSoon setComing={setComing}/>}

</div>
)
}
