
import {motion} from 'framer-motion'

export default function CreateModal({setOpen}){
return(
<div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
<motion.div
initial={{scale:.8,opacity:0}}
animate={{scale:1,opacity:1}}
className="bg-white w-1/2 p-6 rounded shadow">
<h2 className="text-xl font-semibold mb-4">Create Knowledge</h2>

<input placeholder="Title" className="border w-full p-2 mb-3"/>
<textarea placeholder="Description" className="border w-full p-2 mb-3"/>

<div className="flex justify-end gap-2">
<button onClick={()=>setOpen(false)} className="border px-4 py-2">
Close
</button>

<button className="bg-indigo-600 text-white px-4 py-2">
Submit
</button>
</div>

</motion.div>
</div>
)
}
