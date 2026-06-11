export default function Header() {

  const courseAttributes = ["Fundamental", "Core", "Essential"];
  const displayIndex = Math.floor(Math.random() * 3);

  return (
    <header>
      <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {courseAttributes[displayIndex]} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  )
}
