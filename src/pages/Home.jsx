
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import CreateModal from "../components/CreateModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header setOpen={setOpen} />

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card />
          <Card />
          <Card />
        </div>

        {open && <CreateModal setOpen={setOpen} />}
      </div>
    </div>
  );
}
