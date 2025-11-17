import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "./redux/modules/counter/counter.slice"

const App = () => {

  const counter = useSelector((store) => store.counter)
  console.log(counter);


  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(increment())
  }
  const handleDecrement = () => {
    dispatch(decrement())
  }

  return (
    <div className='flex gap-4'>
      <button onClick={handleIncrement} className='bg-pink-400 px-9 py-2.5 rounded-md cursor-pointer'>increment</button>
      <h1 className='text-3xl'>{counter.count}</h1>
      <button onClick={handleDecrement} className='bg-pink-400 px-9 py-2.5 rounded-md cursor-pointer'>decrement</button>
    </div>
  )
}

export default App
