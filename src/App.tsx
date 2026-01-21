import { useState } from "react";
import BlogDetails from "./components/BlogDetails"
import BlogList from "./components/BlogList"
import Header from "./components/Header"
import Navbar from "./components/Navbar"
import CreateBlogModal from "./components/CreateBlogModal";

function App() {

  const [selectedBlogId, setSelectedBlogId] = useState<string>("1");

  return (
    <div className=''>
      <Navbar />
      <Header />
      <div className="flex">
        <div className="w-2/6 px-6">
        <CreateBlogModal />
        <BlogList onSelect={setSelectedBlogId} selectedId={selectedBlogId} />
        </div>
        <div className="w-4/6 px-6">
          <BlogDetails id={selectedBlogId} />
        </div>

      </div>
    </div>
  )
}

export default App
