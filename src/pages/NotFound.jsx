import { NavLink } from "react-router-dom"

function NotFound() {
  return(
    <>
      <div className="flex flex-col justify-center gap-10 items-center bg-gray-200 h-screen">
        <h1 className="text-7xl text-ember-violet">404!</h1>
        <h2>الصفحة غير موجودة</h2>
        <p>عذراً، يبدو أن الصفحة التي تبحث عنها قد تم نقلها، أو إزالتها، أو أن الرابط غير صحيح.</p>
        <NavLink 
          to='/'
          className="flex justify-center items-center bg-lilac-light hover:bg-lilac-mist w-20 h-10 rounded-full"
        >
          الرئيسية
        </NavLink>
      </div>
    </>
  )
}

export default NotFound