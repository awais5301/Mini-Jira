import Logo from './Logo'
import TAB from './TAB'
import Section from './Section'

import {
  useNavigate,
  useLocation,
} from '@tanstack/react-router'

import useMe from '../../../hooks/useMe'

const Slider = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useMe()

  // ----------------------------------
  // Icons
  // ----------------------------------

  const boardIcon = (
    <svg
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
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
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 11C18.2091 11 20 9.20914 20 7C20 4.79086 18.2091 3 16 3C13.7909 3 12 4.79086 12 7C12 9.20914 13.7909 11 16 11Z"
        fill="currentColor"
      />

      <path
        d="M8 11C10.2091 11 12 9.20914 12 7C12 4.79086 10.2091 3 8 3C5.79086 3 4 4.79086 4 7C4 9.20914 5.79086 11 8 11Z"
        fill="currentColor"
        opacity="0.65"
      />

      <path
        d="M16 13C12.6863 13 10 15.6863 10 19V21H22V19C22 15.6863 19.3137 13 16 13Z"
        fill="currentColor"
      />

      <path
        d="M8 13C4.6863 13 2 15.6863 2 19V21H9V19C9 16.8 10 14.85 11.62 13.5C10.57 13.18 9.32 13 8 13Z"
        fill="currentColor"
        opacity="0.65"
      />
    </svg>
  )

  const dashboardIcon = (
    <svg
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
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
        opacity="0.6"
      />

      <path
        d="M14 11H20V13H14V11Z"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  )

  // ----------------------------------
  // Active Routes
  // ----------------------------------

  const isBoardActive =
    location.pathname === '/'

  const isDashboardActive =
    location.pathname === '/dashboard'

  const isUsersActive =
    location.pathname === '/users'

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        flex
        h-dvh
        w-1/6
        min-w-[220px]
        flex-col
        justify-between
        overflow-hidden
        border-r
        border-white/[0.07]
        bg-[#17181c]
      "
    >
      {/* ================================= */}
      {/* TOP */}
      {/* ================================= */}

      <div className="flex min-h-0 flex-1 flex-col">
        {/* ================================= */}
        {/* LOGO */}
        {/* ================================= */}

        <div
          className="
            flex
            h-[64px]
            shrink-0
            items-center
            border-b
            border-white/[0.07]
            px-4
          "
        >
          <Logo />
        </div>

        {/* ================================= */}
        {/* NAVIGATION */}
        {/* ================================= */}

        <nav
          className="
            flex-1
            overflow-y-auto
            px-3
            py-5
          "
        >
          {/* -------------------------------- */}
          {/* MAIN */}
          {/* -------------------------------- */}

          <div>
            <div
              className="
                px-3
                pb-2
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.14em]
                text-white/30
              "
            >
              Workspace
            </div>

            <Section classname="w-full" />

            <div className="mt-2">
              <TAB
                active={isBoardActive}
                onclick={() =>
                  navigate({
                    to: '/',
                  })
                }
                svg={boardIcon}
                Text="Board"
                classname="w-full"
              />
            </div>
          </div>

          {/* -------------------------------- */}
          {/* ADMIN */}
          {/* -------------------------------- */}

          {role === 'admin' && (
            <div className="mt-7">
              <div
                className="
                  mb-2
                  px-3
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.14em]
                  text-white/30
                "
              >
                Administration
              </div>

              <div className="space-y-1">
                <TAB
                  active={isDashboardActive}
                  onclick={() =>
                    navigate({
                      to: '/dashboard',
                    })
                  }
                  svg={dashboardIcon}
                  Text="Dashboard"
                  classname="w-full"
                />

                <TAB
                  active={isUsersActive}
                  onclick={() =>
                    navigate({
                      to: '/users',
                    })
                  }
                  svg={usersIcon}
                  Text="User Management"
                  classname="w-full"
                />
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* ================================= */}
      {/* BOTTOM */}
      {/* ================================= */}

      <div
        className="
          shrink-0
          border-t
          border-white/[0.07]
          px-4
          py-3
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
            text-[11px]
            text-white/30
          "
        >
          <span
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-emerald-400
            "
          />

          <span>
            Mini Jira
          </span>
        </div>
      </div>
    </aside>
  )
}

export default Slider