
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const menu = ["Agents","AI Models","Library","Published","Machines","Queues","Triggers","Jobs","Executions","Vault","Knowledge Base"];

const Header = ({search,setSearch}) => (
  <div className="h-14 bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-between px-6 text-white">
    <div>Workspace</div>
    <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search..." className="px-3 py-1 rounded text-black w-1/3"/>
    <div className="bg-white text-black px-3 py-1 rounded-full">Sarvjeet</div>
  </div>
);

const Sidebar = ({active,setActive}) => (
  <div className="w-60 bg-gray-100 p-4 space-y-2">
    {menu.map(item=>(
      <div key={item} onClick={()=>setActive(item)}
        className={`p-2 rounded cursor-pointer ${active===item?"bg-purple-200":"hover:bg-gray-200"}`}>
        {item}
      </div>
    ))}
  </div>
);

const ComingSoon = ({title}) => (
  <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center h-full">
    <h1 className="text-2xl font-bold mb-2">{title}</h1>
    <p className="text-gray-500">Coming Soon 🚀</p>
  </motion.div>
);

const Card = ({item,onDelete,onEdit}) => (
  <motion.div whileHover={{scale:1.05}} className="border p-4 rounded-xl shadow relative">
    <h3 className="font-semibold">{item.title}</h3>
    <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
    <div className="text-xs mt-3">{item.date}</div>
    <div className="absolute right-2 top-2 space-x-2">
      <button onClick={onEdit}>✏️</button>
      <button onClick={onDelete}>🗑️</button>
    </div>
  </motion.div>
);

const Modal = ({close,save,editData})=>{
  const [title,setTitle]=useState(editData?.title||"");
  const [desc,setDesc]=useState(editData?.desc||"");

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <motion.div initial={{scale:0}} animate={{scale:1}} className="bg-white p-6 rounded-xl w-96 relative">
        <button onClick={close} className="absolute right-2 top-2">X</button>
        <h2 className="mb-4 font-semibold">{editData?"Edit":"Create"} Knowledge</h2>
        <input className="border p-2 w-full mb-2" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title"/>
        <textarea className="border p-2 w-full mb-2" value={desc} onChange={(e)=>setDesc(e.target.value)} placeholder="Description"/>
        <div className="flex justify-end gap-2">
          <button onClick={close} className="border px-3 py-1">Close</button>
          <button onClick={()=>save(title,desc)} className="bg-purple-600 text-white px-3 py-1">Submit</button>
        </div>
      </motion.div>
    </div>
  );
};

export default function App(){
  const [active,setActive]=useState("Knowledge Base");
  const [search,setSearch]=useState("");
  const [modal,setModal]=useState(false);
  const [editIndex,setEditIndex]=useState(null);
  const [data,setData]=useState([]);

  const save=(title,desc)=>{
    if(editIndex!==null){
      const updated=[...data];
      updated[editIndex]={...updated[editIndex],title,desc};
      setData(updated);
      setEditIndex(null);
    }else{
      setData([...data,{title,desc,date:new Date().toLocaleDateString()}]);
    }
    setModal(false);
  };

  const filtered=data.filter(d=>d.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-screen flex flex-col">
      <Header search={search} setSearch={setSearch}/>
      <div className="flex flex-1">
        <Sidebar active={active} setActive={setActive}/>
        <div className="flex-1 p-6">
          {active==="Knowledge Base" ? (
            <>
              <div className="flex justify-between mb-4">
                <h1 className="text-xl font-semibold">Knowledge Base</h1>
                <button onClick={()=>setModal(true)} className="bg-purple-600 text-white px-4 py-2 rounded flex gap-2 items-center">
                  <Plus size={16}/> Create
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {filtered.map((d,i)=>(
                  <Card key={i}
                    item={d}
                    onDelete={()=>setData(data.filter((_,idx)=>idx!==i))}
                    onEdit={()=>{setEditIndex(i);setModal(true);}}
                  />
                ))}
              </div>
            </>
          ) : <ComingSoon title={active}/>}
        </div>
      </div>

      {modal && <Modal close={()=>{setModal(false);setEditIndex(null)}} save={save} editData={editIndex!==null?data[editIndex]:null}/>}
    </div>
  );
}
