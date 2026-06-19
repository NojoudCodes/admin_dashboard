function RecentOrdersCard() {
  const orders = [
    {
      client: 'شركة النور',
      amount: '٥٬٢٠٠ ر.س',
      status: 'مكتمل'
    },
    {
      client: 'مؤسسة الرافد',
      amount: '١٢٬٠٠٠ ر.س',
      status: 'معلق'
    },
    {
      client: 'مجموعة تك',
      amount: '٥٬٢٠٠ ر.س',
      status: 'مكتمل'
    },
    {
      client: 'شركة الأفق',
      amount: '٩٬٥٠٠ ر.س',
      status: 'ملغي'
    },
    {
      client: 'مكتب الإبداع',
      amount: '٦٬١٠٠ ر.س',
      status: 'قيد المعالجة'
    }
  ]
  return(
    <div className="
      grid grid-cols-1 grid-rows-2 bg-white border
      border-gray-200 rounded-lg py-5 px-5 h-96">
      <div className="">
        <div className="flex justify-between items-center">
          <h3 className="text-3xl">حدث الطلبات</h3>
          <p className="text-xl text-ember-violet">عرض الكل</p>
        </div>
        <div className="flex flex-col gap-4 mt-8">
          <div>
              <table className="table-auto w-full border-collapse text-right">
                <thead className="text-gray-400 border-b border-gray-100">
                  <tr>
                    <th>العميل</th>
                    <th>المبلغ</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {orders.map(( order, index ) => (
                  <tr key={index}>
                    <td className="py-4 text-sm font-medium">{order.client}</td>
                    <td className="py-4 text-sm font-medium">{order.amount}</td>
                    <td className="py-4 text-sm font-medium">
                      {
                        order.status === 'مكتمل' ? (
                          <p className="flex justify-center items-center bg-green-200 text-green-600 rounded-lg w-20 text-sm">
                            {order.status}
                          </p>
                        ) : order.status === 'معلق' || order.status === 'قيد المعالجة' ? (
                          <p className="flex justify-center items-center bg-yellow-200 text-yellow-600 rounded-lg w-20 text-sm">
                            {order.status}
                            </p>
                        ) : (
                          <p className="flex justify-center items-center bg-red-200 text-red-600 rounded-lg w-20 text-sm">
                            {order.status}
                          </p>
                        )}
                    </td>
                  </tr>
                ))}
                </tbody>
              </table>
          </div>{/* orders */}
        </div>
      </div>
    </div>
  )
}

export default RecentOrdersCard