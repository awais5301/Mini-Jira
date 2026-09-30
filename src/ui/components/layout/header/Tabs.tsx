interface Props {
  name: string
  onclick: () => void
  active: boolean
}

const Tabs = ({
  name,
  active,
  onclick,
}: Props) => {
  return (
    <button
      type="button"
      onClick={onclick}
      className={`
        relative
        flex
        h-10
        items-center
        px-1
        text-sm
        font-medium
        transition-all
        duration-200
        outline-none

        ${
          active
            ? 'text-[#1677ff]'
            : 'text-gray-500 hover:text-gray-800'
        }

        cursor-pointer
      `}
    >
      {name}

      {/* Active underline */}

      <span
        className={`
          absolute
          bottom-0
          left-0
          h-[2px]
          rounded-full
          bg-[#1677ff]
          transition-all
          duration-200

          ${
            active
              ? 'w-full opacity-100'
              : 'w-0 opacity-0'
          }
        `}
      />
    </button>
  )
}

export default Tabs