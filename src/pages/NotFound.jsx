import { NavLink } from "react-router-dom"

function NotFound() {
  return(
    <>
      <div className="flex flex-col justify-center gap-10 items-center bg-gray-200 h-screen">
        <h1 className="text-7xl text-ember-violet">لا تملك صلاحية!</h1>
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