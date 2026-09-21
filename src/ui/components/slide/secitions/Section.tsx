interface props {
    classname?: string
}
const Section = ({classname = 'w-1/10'}: props) => {
  return (
    
    <div className={`bg-[#232428] h-[10dvh] p-[clamp(0rem,1vw,1rem)] ${classname} mx-auto rounded-xl flex flex-col justify-center `}>
      <p className="text-white text-sm">PBG Web Rebuild</p>
      <p className="text-gray-500 text-xs">PBG . Software project</p>
    </div>
    
  )
}

export default Section
