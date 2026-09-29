interface Props {
  Text: string
  classname: string

  svg: string
  active: boolean
  onclick: () => void
}

const TAB = ({
  Text,
  classname,
  svg,
  active,
  onclick,
}: Props) => {
  return (
    <div className="mb-1">


      <div
        onClick={onclick}
        className={`
          ${classname}
          mx-auto
          h-[5vh]
          min-h-[38px]
          px-3
          rounded-lg
          cursor-pointer
          flex
          items-center
          gap-2.5
          text-sm
          font-medium
          transition-all
          duration-200
          select-none

          ${
            active
              ? `
                bg-[#1677ff]
                text-white
                shadow-[0_4px_12px_rgba(22,119,255,0.25)]
              `
              : `
                text-gray-400
                hover:bg-white/6
                hover:text-gray-100
              `
          }
        `}
      >

        <span
          className={`
            shrink-0
            flex
            items-center
            justify-center
            ${
              active
                ? "text-white"
                : "text-gray-500"
            }
          `}
        >
          {svg}
        </span>



        <span className="truncate">
          {Text}
        </span>

      </div>
    </div>
  )
}

export default TAB