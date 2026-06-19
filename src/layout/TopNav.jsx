import { 
  Search, Bell, Settings
} from 'lucide-react';

function TopNav() {
  return(
    <>
      <nav className="
        grid grid-cols-[1fr_3fr_1fr] gap-9 items-center bg-white
        border-b border-b-gray-300 px-12 py-3
      ">
        <p>لوحة التحكم</p>
        <div className="relative flex items-center gap-2">
          <Search 
            size={20} 
            className="absolute top-3 right-5"
          />
          <input 
            type="text" name="search" 
            id="search" placeholder="بحث..." 
            className="bg-gray-100 border-2border-gray-200 py-2 px-12 rounded-xl w-full"
          />
        </div>
        <div className="flex justify-between items-center w-40">
          <div className="relative border border-gray-300 rounded-lg p-3">
            <span className="absolute top-2 right-2 bg-red-600 w-1.5 h-1.5 rounded-full"></span>
            <Bell size={20} />
          </div>
          <div className="border border-gray-300 rounded-lg p-3">
            <Settings size={20} />
          </div>
          <div className="
          flex justify-center items-center bg-vivid-amethyst 
          text-white rounded-full w-10 h-10
          ">
            <p>أح</p>
          </div>
        </div>
      </nav>
    </>
  )
}

export default TopNav