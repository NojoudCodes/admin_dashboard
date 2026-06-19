import StatCard from '../components/StatCard';
import Button from '../components/Button';


import { LogOut, User } from 'lucide-react';
import Logo from '../layout/Logo';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_CREDENTIALS } from '../mockData';

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handelLogin = (e) => {
    e.preventDefault();
    if(email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("userRole", ADMIN_CREDENTIALS.role)
      localStorage.setItem("userName", ADMIN_CREDENTIALS.name)

      navigate('/dashboard')
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة!");
    }
  }

  return(
    <>
      <section className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 lg:h-screen">
        <div className="
          relative flex flex-col justify-between bg-deep-indigo
        text-white p-12 overflow-hidden
        ">
          <div className="
            before:content[''] before:absolute before:-top-20 before:-left-20 
            before:bg-lilac-light before:w-98 before:h-98 before:rounded-full
          "></div>
            <Logo bgColor='indigo-night' />
          <div>
            <h1 className="text-3xl lg:text-6xl lg:leading-20"> 
              مرحباً بك في نظام <br />
            الإدارة المتكامل
            </h1>
            <p className="text-gray-400 pt-2.5 text-xl">
              إدارة مشاريعك وفرق العمل <br />
              وتتبع الأداء من مكان واحد
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <StatCard
            number='٢٤٨'
            info='مستخدم نشط'
          />
          <StatCard
            number='١٢'
            info='مشروع جارٍ'
          />
          <StatCard
            number='٩٨٪'
            info='وقت التشغيل'
          />
          </div>
          <div className="
            after:content[''] after:absolute after:-bottom-20 after:-right-20
            after:bg-lilac-light after:w-80 after:h-80 after:rounded-full
          "></div>
        </div>
        <div className="flex flex-col lg:justify-center lg:gap-5 p-14">
          <div>
            <h2 className="text-3xl">
              تسجيل الدخول
            </h2>
            <p className="text-sm mt-2">
              أدخل بياناتك للوصول إلى لوحة التحكم
            </p>
          </div>
          <form onSubmit={handelLogin} className="lg:w-10/12 mt-8">
            <div className="flex flex-col gap-2 mb-2">
              <label htmlFor="email">
                البريد الالكتروني
              </label>
              <input id="email" type="email" onChange={e => setEmail(e.target.value)} required
                placeholder="admin@company.com" className="
                border border-gray-300 hover:border-lilac-mist rounded-lg p-2
              " />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password">
                كلمة المرور
              </label>
              <input id="password" type="password"  onChange={e => setPassword(e.target.value)} required
              className=" border border-gray-300 hover:border-lilac-mist rounded-lg p-2
              " />
              <div className="
                text-vivid-amethyst text-lg font-semibold mt-2 text-left cursor-pointer
              ">
                نسيت كلمة المرور؟
              </div>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div className="flex flex-col gap-6 mt-10">
              <Button
                type="submit"
                text='الدخول'
                icon={ <LogOut size={15} /> }
              />
              <div className="flex items-center my-6">
                <hr className="grow border-t border-gray-300" />
                <span className="px-4 text-gray-500 text-sm font-medium bg-white">
                  أو
                </span>
                <hr className="grow border-t border-gray-300" />
              </div>
              <Button
                type="button"
                text='الدخول كضيف'
                onClick = {() => navigate('/guest')}
                icon={ <User size={15} /> }
              />
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default Login