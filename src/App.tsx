

import FoodCartItem from "./Featurs/foodcart/FoodCartItem";
import FoodCartSection from "./Featurs/foodcart/FoodCartSection";
import Footer from "./sections/footer";
import Header from "./sections/Header";



const App = () => {

  const ad = "this is tital form app component"

  const myFavoriteComponent = 'Header'

  const people = [
    'Creola Katherine Johnson: mathematician',
    'Mario José Molina-Pasquel Henríquez: chemist',
    'Mohammad Abdus Salam: physicist',
    'Percy Lavon Julian: chemist',
    'Subrahmanyan Chandrasekhar: astrophysicist'
  ];

  let rendering = people.map(item => <li>{item}</li>)



  return (
    <>
      {/* <Header tital={ad} anather="this is anather" data={[1, 2, 3, 4,]} /> */}

      {myFavoriteComponent == "Header" ? <Header /> : <Footer />}


      <FoodCartSection tital="this is food cart section tital">
        <FoodCartItem />
        <ul>
          {/* {people.map((item) => {

            return <li>{item}</li>
          })} */}
          {rendering}

        </ul>
      </FoodCartSection>

    </>


  )

}

export default App;