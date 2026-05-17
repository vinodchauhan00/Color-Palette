import { useState } from 'react'
import Hearde from './components/Hearde'
import Body from './components/Body'
function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='flex flex-col h-[100vh]'>
    <Hearde />
    <Body />
   </div>
  )
}

export default App
