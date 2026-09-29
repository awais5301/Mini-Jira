import Logo from "./Logo"
import TAB from "./TAB"
import Section from "./Section"
import {
  useNavigate,
  useLocation,
} from "@tanstack/react-router"
import useMe from "../../../hooks/useMe"

const Slider = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useMe()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate({ to: "/signin" })
  }


  const boardIcon = (
    <svg
      className="w-[18px] h-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 5.5C4 4.67157 4.67157 4 5.5 4H10V20H5.5C4.67157 20 4 19.3284 4 18.5V5.5Z"
        fill="currentColor"
      />
      <path
        d="M12 4H18.5C19.3284 4 20 4.67157 20 5.5V10H12V4Z"
        fill="currentColor"
      />
      <path
        d="M12 12H20V18.5C20 19.3284 19.3284 20 18.5 20H12V12Z"
        fill="currentColor"
      />
    </svg>
  )

  const usersIcon = (
    <svg
      className="w-[18px] h-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 11C18.2091 11 20 9.20914 20 7C20 4.79086 18.2091 3 16 3C13.7909 3 12 4.79086 12 7C12 9.20914 13.7909 11 16 11Z"
        fill="currentColor"
      />
      <path
        d="M8 11C10.2091 11 12 9.20914 12 7C12 4.79086 10.2091 3 8 3C5.79086 3 4 4.79086 4 7C4 9.20914 5.79086 11 8 11Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M16 13C12.6863 13 10 15.6863 10 19V21H22V19C22 15.6863 19.3137 13 16 13Z"
        fill="currentColor"
      />
      <path
        d="M8 13C4.68629 13 2 15.6863 2 19V21H9V19C9 16.8 10 14.85 11.62 13.5C10.57 13.18 9.32 13 8 13Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  )


  const dashboardIcon = (
    <svg
      className="w-[18px] h-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 13H10V20H4V13Z"
        fill="currentColor"
      />
      <path
        d="M14 4H20V20H14V4Z"
        fill="currentColor"
      />
      <path
        d="M4 4H10V9H4V4Z"
        fill="currentColor"
        opacity="0.65"
      />
      <path
        d="M14 11H20V13H14V11Z"
        fill="currentColor"
        opacity="0.65"
      />
    </svg>
  )

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        h-dvh
        w-1/6
        min-w-[220px]
        bg-[#17181c]
        border-r border-white/[0.06]
        flex flex-col
        justify-between
      "
    >

      <div className="flex flex-col min-h-0">


        <div className="px-3 py-2.5 border-b border-white/[0.06]">
          <Logo />
        </div>


        <nav className="px-3 pt-5">
          <Section classname="w-full" />

          <div className="mt-3 space-y-1">


            <TAB
              active={location.pathname === "/"}
              onclick={() =>
                navigate({
                  to: "/",
                })
              }
              svg={boardIcon}
              Text="Board"
              classname="w-full"
            />


            {role === "admin" && (
              <>
                <TAB
                  active={location.pathname === "/users"}
                  onclick={() =>
                    navigate({
                      to: "/users",
                    })
                  }
                  svg={usersIcon}
                  Text="User Management"
                  classname="w-full"
                />

                <TAB
                  active={location.pathname === "/dashboard"}
                  onclick={() =>
                    navigate({
                      to: "/dashboard",
                    })
                  }
                  svg={dashboardIcon}
                  Text="Dashboard"
                  classname="w-full"
                />
              </>
            )}
          </div>
        </nav>
      </div>


      <div className="p-3 border-t border-white/[0.06]">

        <button
          onClick={handleLogout}
          className="
            group
            w-full
            h-10
            flex
            items-center
            justify-center
            gap-2
            rounded-lg
            text-[13px]
            font-medium
            text-red-400
            bg-red-500/[0.07]
            border border-red-500/[0.08]
            hover:bg-red-500/[0.14]
            hover:text-red-300
            transition-all
            duration-200
          "
        >
          <svg
            className="
              w-[17px]
              h-[17px]
              transition-transform
              duration-200
              group-hover:translate-x-0.5
            "
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 17L15 12L10 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 12H3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M21 19V5C21 3.89543 20.1046 3 19 3H13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          Logout
        </button>
      </div>
    </aside>
  )
}

export default Slider