function ActivityLogCard() {
  const activities = [
    {
      style: 'bg-ember-violet',
      message: 'تم إضافة مستخدم جديد',
      time: 'منذ ٥ د'
    },
    {
      style: 'bg-green-600',
      message: 'اكتمل مشروع التصميم',
      time: 'منذ ٢ س'
    },
    {
      style: 'bg-orange-600',
      message: 'فاتورة بانتظار الموافقة',
      time: 'منذ ٤ س'
    },
    {
      style: 'bg-red-600',
      message: 'تنبيه أمان — محاولة دخول',
      time: 'منذ أمس'
    },
    {
      style: 'bg-purple-600',
      message: 'تحديث النظام بنجاح',
      time: 'منذ أمس'
    },
  ]

  return(
    <div className="
      grid grid-cols-1 grid-rows-2 bg-white border
      border-gray-200 rounded-lg py-10 px-5 h-96">
      <div className="">
        <div className="flex justify-between items-center">
          <h3 className="text-3xl">آخر الأنشطة</h3>
          <p className="text-xl text-ember-violet">كل الأنشطة</p>
        </div>
        <div className="flex flex-col gap-4 mt-8">
          <div>
            {activities.map(( activity, index ) => (
              <div key={index} className="grid grid-cols-[3fr_1fr] gap-9 py-2">
                <div className="flex items-center gap-5">
                  <div className={`${ activity.style } w-3 h-3 rounded-full`}></div>
                  <p className="text-xl">{ activity.message }</p>
                </div>
                  <p className="text-lg">{ activity.time  }</p>
              </div>
            ))}
          </div>{/* activities */}
        </div>
      </div>
    </div>
  )
}

export default ActivityLogCard