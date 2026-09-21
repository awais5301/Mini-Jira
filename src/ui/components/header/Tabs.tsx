interface props{
    name: string
    onclick: ()=>void
    active: boolean
}

const Tabs = ({name, active , onclick}: props) => {
  return (
    <div className={`cursor-pointer ${active ? `border-b-2 border-[#1677ff]`: ``}`} onClick={onclick}>{name}</div>
  )
}

export default Tabs
