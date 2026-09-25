import { useNavigate } from "@tanstack/react-router"
import logo from "../../../assets/logo.png"

const Logo = () => {
  const navigate = useNavigate()

  return (
    <div
      className="flex p-[clamp(1rem,1.5vw,2rem)] cursor-pointer"
      onClick={() => navigate({ to: "/" })}
    >
      <img
        src={logo}
        alt="Mini Jira"
        className="w-6 h-6 object-contain"
      />

      <h1 className="text-white justify-center items-center flex font-bold pl-2 text-sm md:text-md">
        Mini Jira
      </h1>
    </div>
  )
}

export default Logo