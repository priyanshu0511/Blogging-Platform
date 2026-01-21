const Navbar = () => {
  return (
    <div className='top-0 justify-between w-full bg-white p-4 shadow-md flex-row flex items-center'>
        <p className='font-bold'>CA Monk</p>
        <div className='flex gap-4'>
            <button>Tools</button>
            <button>Practice</button>
            <button>Events</button>
            <button>Job Board</button>
            <button>Points</button>
        </div>
        <button className='bg-purple-600 text-white px-2 py-1 rounded-md'>Profile</button>
    </div>
  )
}

export default Navbar