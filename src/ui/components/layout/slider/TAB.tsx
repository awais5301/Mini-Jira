interface props {
  Text: string
  classname: string
  heading: string
  svg: string
  active: boolean
  onclick: ()=> void
}
const TAB = ({ Text , classname , heading , svg, active, onclick}: props) => {
  return (
    <div onClick={onclick} >
      <p  className="text-gray-500 text-xs font-bold p-[clamp(1rem,1.5vw,2rem)]">{heading}</p>
      <h1   className={ ` ${active ? `bg-[#1677ff] ` : `hover:bg-gray-400`} cursor-pointer text-white h-[5dvh] p-[clamp(0rem,1vw,1rem)] ${classname} mx-auto rounded flex  items-center text-sm items`}><span>{svg}</span>{Text}</h1>
    </div>
  )
}

export default TAB
