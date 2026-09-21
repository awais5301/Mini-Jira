import Logo from "./Logo"
import TAB from "./secitions/TAB"
import Section from "./secitions/Section"
import { useNavigate, useLocation } from "@tanstack/react-router"
import useMe from "../../hooks/useMe"

const Slider = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useMe()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate({ to: "/signin" })
  }

  const svg = (
    <svg
      className="pr-1 w-3 h-3 text-gray-800 dark:text-white"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M1 5h1.424a3.228 3.228 0 0 0 6.152 0H19a1 1 0 1 0 0-2H8.576a3.228 3.228 0 0 0-6.152 0H1a1 1 0 1 0 0 2Zm18 4h-1.424a3.228 3.228 0 0 0-6.152 0H1a1 1 0 0 0 0 2h10.424a3.228 3.228 0 0 0 6.152 0H19a1 1 0 0 0 0-2Zm0 6H8.576a3.228 3.228 0 0 0-6.152 0H1a1 1 0 0 0 0 2h1.424a3.228 3.228 0 0 0 6.152 0H19a1 1 0 0 0 0-2Z" />
    </svg>
  )

  return (
    <div className="fixed left-0 top-0 bg-[#17181c] h-dvh w-1/6 flex flex-col justify-between">

      <div>
        <Logo />

        <Section classname="w-[80%]" />

        <TAB
          active={location.pathname === "/"}
          onclick={() => navigate({ to: "/" })}
          svg={svg as unknown as string}
          Text="Board"
          classname="w-[80%]"
          heading="Planning"
        />

        <TAB
          active={location.pathname === "/profile"}
          onclick={() => navigate({ to: "/profile" })}
          svg={svg as unknown as string}
          Text="Settings"
          classname="w-[80%]"
          heading="Settings"
        />

        {role === "admin" && (
          <TAB
            active={location.pathname === "/users"}
            onclick={() => navigate({ to: "/users" })}
            svg={svg as unknown as string}
            Text="User List"
            classname="w-[80%]"
            heading="User Manggement"
          />
        )}
      </div>

      <button
        onClick={handleLogout}
        className="w-[80%] mx-auto mb-5 py-2 rounded-md text-white bg-red-600 hover:bg-red-700"
      >
        Logout
      </button>

    </div>
  )
}

export default Slider