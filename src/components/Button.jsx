function Button({ type ,text, icon, onClick }) {
  return(
    <>
      <button
        type={type}
        className="
        flex justify-center items-center gap-2 border border-gray-300 
        hover:border-lilac-mist w-full h-10 rounded-lg cursor-pointer
        "
        onClick={onClick}
      >
        { icon }
        { text }
      </button>
    </>
  )
}

export default Button