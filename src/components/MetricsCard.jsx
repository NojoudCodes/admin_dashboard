import { 
  TrendingUp, TrendingDown
} from 'lucide-react';

function MetricsCard({title, value, percentage, isPositive = false, icon, iconStyle}) {
  return(
    <>
      <div className="
        flex flex-col gap-3 p-8 w-56
        bg-white border border-gray-200 rounded-lg 
      ">
        <div className="flex items-center gap-3">
          <div className={`
            flex justify-center items-center w-10 h-10 rounded-lg
            ${iconStyle}
          `}>
            {icon}
          </div>
          <div>
            {isPositive ?
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp size={20} />
              {percentage}
            </div>
            : 
            <div className="flex items-center gap-2 text-red-600">
              <TrendingDown size={20} />
              {percentage}
            </div>
            }
          </div>
        </div>
        <div>
          <h4 className="text-3xl">{value}</h4>
          <p className="text-xl">{title}</p>
        </div>
      </div>
    </>
  )
}

export default MetricsCard