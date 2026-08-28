import StatCard from '../components/StatCard';
import Button from '../components/Button';


import { LogOut } from 'lucide-react';
import Logo from '../layout/Logo';
import { useNavigate } from 'react-router-dom';
import { ADMIN_CREDENTIALS } from '../mockData';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { register, handleSubmit, setError, formState: {errors} } = useForm()
  const navigate = useNavigate()
  const { login } = useAuth()

  const handelLogin = (data) => {
    if(data.email === ADMIN_CREDENTIALS.email && data.password === ADMIN_CREDENTIALS.password) {
      login({
        name: ADMIN_CREDENTIALS.name,
        role: ADMIN_CREDENTIALS.role
      })

      navigate('/dashboard')
      return;
    }
    setError("root", {
      type: "manual",
      message: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    });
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
          <form onSubmit={handleSubmit(handelLogin)} className="lg:w-10/12 mt-8">
            <div>
              <div className="flex flex-col gap-2 mb-2">
                <label htmlFor="email">
                  البريد الالكتروني
                </label>
                <input 
                  id="email" 
                  type="email" 
                  placeholder="admin@company.com" 
                  className="border border-gray-300 hover:border-lilac-mist rounded-lg p-2" 
                  {...register("email", {required: "البريد الإلكتروني مطلوب"})}
                />
              </div>
              {errors.email && 
                <div className="mb-3">
                  <p className="text-red-400">{errors.email.message}</p>
                </div>
              }
            </div>
            <div>
              <div className="flex flex-col gap-2">
                <label htmlFor="password">
                  كلمة المرور
                </label>
                <input 
                  id="password" 
                  type="password"
                  className=" border border-gray-300 hover:border-lilac-mist rounded-lg p-2"
                  {...register("password", {
                    required: "كلمة المرور مطلوبة", 
                    minLength: {
                      value: 8,
                      message: "كلمة المرور يجب ان تكون اكثر من ٨ حروف"
                    },
                    maxLength: {
                      value: 20,
                      message: "كلمة المرور يجب ان تكون اقل من ٢٠ حرف"
                    }
                })} 
                />
              </div>
              {errors.password && 
                <div className="mb-3">
                  <p className="text-red-400">{errors.password.message}</p>
                </div>
              }
              <div className="
                text-vivid-amethyst text-lg font-semibold mt-2 text-left cursor-pointer
              ">
                نسيت كلمة المرور؟
              </div>
            </div>

            <div className="flex flex-col gap-6 mt-10">
              <Button
                type="submit"
                text='الدخول'
                icon={ <LogOut size={15} /> }
              />
            </div>
          {errors.root && (
            <p className="mt-3 text-red-400">
              {errors.root.message}
            </p>
          )}
          </form>
        </div>
      </section>
    </>
  )
}

export default Login