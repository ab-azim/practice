import FoodCartItem from "./Featurs/foodcart/FoodCartItem";
// import FoodCartSection from "./Featurs/foodcart/FoodCartSection";
import Footer from "./sections/Futter";
import Header from "./sections/Header";

const foodCartData: object[] = [

  {
    id: 1,
    tital: 'food one'
  },
  {
    id: 2,
    tital: 'food one'
  },
  {
    id: 3,
    tital: 'food one'
  }
]

const myName: string = 'Azim'

const App = () => {
  return (
    <>

      <Header />
      {myName}

      {foodCartData.map(item => <FoodCartItem />)}






      <Footer />
    </>
  )
}

export default App;