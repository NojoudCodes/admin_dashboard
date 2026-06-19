import { NavLink } from "react-router-dom"

function NavLinks({ url, text, icon, notifications = 0, isActive = false }) {
  return(
    <>
      <div className="mt-1.5">
        <NavLink  
          className={`
            flex justify-between items-center p-3 rounded-xl
            ${isActive ? 'bg-lilac-light' : 'hover:bg-lilac-light'}
          `}
          to={url}
        >
          <div className="flex items-center gap-2.5">
            {icon}
            {text}
          </div>
          {notifications > 0 && (
            <span className="
              bg-lilac-light text-lilac-mist py-1 px-2 rounded-lg
            "> {notifications} </span>
          )}
        </NavLink>
      </div>
    </>
  )
}

export default NavLinks