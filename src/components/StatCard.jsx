function StatCard({ number, info }){
  return(
    <>
      <div className="
        flex flex-col justify-center items-center
        bg-lilac-light px-3 py-5 rounded
      ">
        <h4 className="text-xl">{ number }</h4>
        <p className="text-xs">{ info }</p>
      </div>
    </>
  )
}

export default StatCard