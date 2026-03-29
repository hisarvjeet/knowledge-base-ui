
export default function Modal({setOpen}){
return(
<div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
<div className="bg-white p-6">
<h3>Create</h3>
<input className="border p-2 w-full mb-2"/>
<button onClick={()=>setOpen(false)}>Close</button>
</div>
</div>
)
}
