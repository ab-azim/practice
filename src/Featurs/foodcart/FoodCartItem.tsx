
const FoodCartItem = () => {

    let myClick = ""

    let ClickHandelar = (item) => {

        // myClick = 

        alert(item)

    }

    return (
        <div>
            <div className="p-2 m-2 border">Food Cart Item</div>


            <h1 className="text-3xl">This content is: {myClick} </h1>

            <button onClick={() => { ClickHandelar("this is aftter ckick result") }} className="bg-pink-500 px-4 py-2 cursor-pointer rounded-2xl text-stone-300 ml-[50px] hover:bg-yellow-300 hover:text-red-400">Click Me</button>
        </div>
    )
}

export default FoodCartItem;