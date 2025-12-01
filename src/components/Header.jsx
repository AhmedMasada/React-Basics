import logo from '../assets/react-core-concepts.png'

const Header = () => {
    const words = ["Fundamental", "Core", "Basics"];
    const getRandomWord = (idx) => {
        return Math.floor(Math.random() * (idx + 1));
    }
    
  return (
    <div>
        <header>
        <img src={logo} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {words[getRandomWord(2)]} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
    </div>
  )
}

export default Header