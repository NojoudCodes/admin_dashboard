function WeeklyRevenueCard() {
  return(
    <>
      <div className="
        grid grid-cols-1 grid-rows-2 bg-white border
        border-gray-200 rounded-lg w-full h-96 py-4 px-10">
        <div className="flex flex-col justify-between h-50">
          <div className="flex justify-between items-center">
            <h3 className="text-3xl">الإيرادات الأسبوعية</h3>
            <p className="text-xl text-ember-violet">عرض التقرير</p>
          </div>
          <div className="flex justify-between items-center gap-4">
            <p>أح</p>
            <p>إث</p>
            <p>ثل</p>
            <p>أر</p>
            <p>خم</p>
            <p>جم</p>
            <p>سب</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default WeeklyRevenueCard