import { Blocks } from 'lucide-react';

function Logo({ bgColor}) {
  return(
    <div className="flex items-center gap-5">
      <span className={`
        flex justify-center items-center 
        bg-${bgColor} w-10 h-10 rounded
      `}>
        <Blocks
          size={25}
        />
      </span>
      <p className="text-2xl">لوحة الادارة</p>
    </div>
  )
}


export default Logo