import './HomePage.css';

function HomePage() {
    return (
        <div>
            <h1 align="center">Welcome to the Hotpot Website!</h1>
            <img src='./homehotpot.jpg' alt='hotpot' className="Hotpot_photo"/>
            <div className='Content'>
                <h2>What is Hotpot?</h2>
                <p>Hotpot starts with a simmering pot of hot soup at the center of the table. All you have to do is add your choice
                    of ingredients, such as thinly sliced meats, seafood, vegetables, and noodles into the pot. Typically, you would use 
                    chopsticks or tongs to handle the ingredients. The food would absorb the flavor of the soup and you can take 
                    them out once it's done cooking. There are additional dipping sauces and condiments available to enhance the flavor 
                    of the cooked ingredients.</p>
            </div>
        </div>
    );
}

export default HomePage;