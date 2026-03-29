
import {motion} from 'framer-motion'

export default function ComingSoon({setComing}){
return(
<div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
<motion.div
initial={{y:50,opacity:0}}
animate={{y:0,opacity:1}}
className="bg-white p-8 rounded text-center w-1/3">

<h2 className="text-xl font-bold mb-2">
Coming Soon...
</h2>

<p className="text-gray-500 mb-4">
This feature will be available soon
</p>

<button 
onClick={()=>setComing(false)}
className="bg-indigo-600 text-white px-4 py-2 rounded">
Close
</button>

</motion.div>
</div>
)
}
