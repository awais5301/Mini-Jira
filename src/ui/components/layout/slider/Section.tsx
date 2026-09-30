interface Props {
  classname?: string
}

const Section = ({ classname = 'w-full' }: Props) => {
  return (
    <div
      className={`
        ${classname}
        mx-auto
        rounded-xl
        bg-[#232428]
        border border-white/[0.06]
        px-4 py-3
        flex flex-col justify-center
        transition-all duration-200
        hover:bg-[#292a2f]
      `}
    >
      <p className="text-white text-sm font-medium leading-5">
        PBG Web Rebuild
      </p>

      <p className="text-white/40 text-xs mt-1">
        PBG · Software Project
      </p>
    </div>
  )
}

export default Section