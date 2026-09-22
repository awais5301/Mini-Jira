import { useNavigate } from "@tanstack/react-router"
const Logo = () => {
  const navigate = useNavigate()
  return (
    <div className="flex p-[clamp(1rem,1.5vw,2rem)] cursor-pointer" onClick={()=> navigate({to: '/'})}>
      <h1 className="bg-[#1677ff] rounded-md text-white font-medium md:w-5 md:h-5 lg:w-6 lg:h-6 items-center justify-center flex">J</h1>
      <h1 className="text-white justify-center items-center flex font-bold pl-2 text-sm md:text-md ">Mini Jira</h1>
    </div>
  )
}

export default Logo
