
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Knowledge from '../pages/Knowledge'

export default function Layout(){
return(
<div className="flex">
<Sidebar/>
<div className="flex-1 bg-gray-100 min-h-screen">
<Header/>
<Knowledge/>
</div>
</div>
)
}
