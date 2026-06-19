import ActivityLogCard from "../components/ActivityLogCard";
import MetricsCard from "../components/MetricsCard";
import RecentOrdersCard from "../components/RecentOrdersCard";
import WeeklyRevenueCard from "../components/WeeklyRevenueCard";
import Logo from "../layout/Logo"
import NavLinks from "../layout/NavLinks"
import TopNav from "../layout/TopNav";

import { 
  MailOpen, AlignEndHorizontal, 
  Bell, Users, Folder, ReceiptText,
  ClipboardClock, Settings, Shield
} from 'lucide-react';

function Dashboard() {
  const groupedLinks = {
    Main: [
      {
        url: '#',
        text: 'لوحة التحكم',
        icon: <MailOpen size={20} />,
        notifications: 0,
        isActive: true
      },
      {
        url: '#',
        text: 'التقارير',
        icon: <AlignEndHorizontal size={20} />,
        notifications: 0,
        isActive: false
      },
      {
        url: '#',
        text: 'الإشعارات',
        icon: <Bell size={20} />,
        notifications: 5,
        isActive: false
      },
    ],
    Management: [
      {
        url: '#',
        text: 'المستخدمون',
        icon: <Users size={20} />,
        notifications: 0,
        isActive: false
      },
      {
        url: '#',
        text: 'المشاريع',
        icon: <Folder size={20} />,
        notifications: 0,
        isActive: false
      },
      {
        url: '#',
        text: 'الفواتير',
        icon: <ReceiptText size={20} />,
        notifications: 2,
        isActive: false
      },
      {
        url: '#',
        text: 'الفواتير',
        icon: <ClipboardClock size={20} />,
        notifications: 0,
        isActive: false
      },
    ],
    System: [   
      {
        url: '#',
        text: 'الاعدادت',
        icon: <Settings size={20} />,
        notifications: 0,
        isActive: false
      },
      {
        url: '#',
        text: 'الامان',
        icon: <Shield size={20} />,
        notifications: 0,
        isActive: false
      }
    ],
  }

  const stats = [
    {
      iconStyle: 'bg-lilac-light text-ember-violet',
      icon: <Users size={20} />,
      isPositive: true,
      percentage: '+١٢٪',
      value: '٢٤٨',
      title: 'إجمالي المستخدمين'
    },
    {
      iconStyle: 'bg-green-100 text-green-600',
      icon: <Users size={20} />,
      isPositive: true,
      percentage: '+٨٪',
      value: '٤٧.٢ك',
      title: 'الإيرادات الشهرية'
    },
    {
      iconStyle: 'bg-yellow-100 text-yellow-600',
      icon: <Users size={20} />,
      isPositive: true,
      percentage: '+٣٪',
      value: '١٢',
      title: 'مشاريع نشطة'
    },
    {
      iconStyle: 'bg-red-100 text-red-600',
      icon: <Users size={20} />,
      isPositive: false,
      percentage: '+٣٪',
      value: '٢٤',
      title: 'طلبات الدعم'
    },
  ]

  const groupTitleArabic = {
    Main: 'الرئيسية',
    Management: 'الإدارة',
    System: 'النظام'
  }

  return(
    <>
      <section className="flex justify-center items-center h-screen bg-gray-100 lg:hidden px-12">
        <h1 className="text-5xl text-ember-violet text-center">Sorry, you can't use the dashboard on smaller screen</h1>
      </section>
      <section className="hidden lg:grid grid-cols-1 grid-rows-2 lg:grid-cols-[1fr_3fr] lg:grid-rows-1">
        <aside className="flex flex-col bg-indigo-night text-lilac-mist p-12">
          <Logo bgColor='deep-indigo' />
          <div className="mt-8">
            {Object.keys(groupedLinks).map((groupName) => (
              <div key={groupName} className="flex flex-col gap-1">
                <h3 className="text-xs text-gray-400">
                  {groupTitleArabic[groupName]}
                </h3>
                {groupedLinks[groupName].map((link, index) => (
                  <NavLinks 
                    key={index}
                    url={link.url}
                    text={link.text}
                    icon={link.icon}
                    notifications={link.notifications}
                    isActive={link.isActive}
                  />
                ))}
              </div>
            ))}
          </div>
        </aside>
        <main className="bg-gray-100 pb-12">
          <TopNav />
          <div className="grid grid-cols-4 py-5 px-12">
            {stats.map((stat, index) =>(
              <MetricsCard
                key={index}
                iconStyle= {stat.iconStyle}
                icon= {stat.icon}
                isPositive= {stat.isPositive} 
                percentage= {stat.percentage}
                value= {stat.value}
                title= {stat.title}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-4 px-12">
            <WeeklyRevenueCard />
            <ActivityLogCard />
            <RecentOrdersCard />
          </div>
        </main>
      </section>
    </>
  )
}

export default Dashboard