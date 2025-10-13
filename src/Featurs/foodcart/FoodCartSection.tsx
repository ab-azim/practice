
const FoodCartSection = (props) => {

    // console.log(props, children);


    return (

        <div>Food Cart Section
            {props.tital}
            {props.children}

        </div>
    )
}

export default FoodCartSection;