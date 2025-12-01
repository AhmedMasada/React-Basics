
const TabButton = ({title, isClicked, ...props}) => {
  return (
    <div>
        <button className={isClicked ? "active" : ""} {...props}>{title}</button>
    </div>
  )
}

export default TabButton