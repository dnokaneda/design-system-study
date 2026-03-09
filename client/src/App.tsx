import { ExampleButton, useTheme } from 'design-system-study'

function App() {
  const { toggleTheme } = useTheme()

  return (
    <>
      <ExampleButton size='large' onClick={toggleTheme}>Click me</ExampleButton>
    </>
  )
}

export default App
