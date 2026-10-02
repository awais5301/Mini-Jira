import { useEffect, useRef, useState } from 'react'

import { Avatar } from 'antd'
import { UserOutlined } from '@ant-design/icons'

import Tabs from './Tabs'
import useActive from '../../../hooks/useActivats'
import useMe from '../../../hooks/useMe'
import ProfileCard from './Card'

const Header = () => {
const [profileOpen, setProfileOpen] = useState(false)
const profileRef = useRef<HTMLDivElement>(null)

const { avatar, role } = useMe()
const { activate, isActive } = useActive('section1')

useEffect(() => {
const handleClickOutside = (event: MouseEvent) => {
if (
profileRef.current &&
!profileRef.current.contains(event.target as Node)
) {
setProfileOpen(false)
}
}


document.addEventListener('mousedown', handleClickOutside)

return () => {
  document.removeEventListener('mousedown', handleClickOutside)
}


}, [])

return (
   <header className="sticky top-0 z-50 h-16 w-full border-b border-gray-200 bg-white">
     <div className="flex h-full items-center justify-between px-6">
       <div className="flex h-full items-center">
<Tabs
name="Board"
active={isActive('section1')}
onclick={() => activate('section1')}
/>

 </div>


    <div ref={profileRef} className="relative ml-4">
      <button
        type="button"
        aria-label="Toggle profile menu"
        aria-expanded={profileOpen}
        onClick={() => setProfileOpen((prev) => !prev)}
        className="flex cursor-pointer items-center justify-center rounded-full p-1 transition-colors duration-150 hover:bg-gray-100"
      >
        <div className="relative">
          <Avatar
            src={avatar}
            size={32}
            icon={<UserOutlined />}
          />

          {role === 'admin' && (
            <span className="absolute -bottom-1.75 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white bg-[#1677ff] px-1.5 py-px text-[8px] font-bold leading-2.75 text-white shadow-sm">
              ADMIN
            </span>
          )}
        </div>
      </button>

      {profileOpen && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-[1001]">
          <ProfileCard />
        </div>
      )}
    </div>
  </div>
</header>


)
}

export default Header
