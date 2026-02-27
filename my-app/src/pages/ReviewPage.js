import './ReviewPage.css';

function ReviewPage() {
    const soups = [{name: 'Herbal Soup', img: './beef.jpg'}, 
        {name: 'Mushroom Soup'}, 
        {name: 'Pork Bone Soup'}, 
        {name: 'Tomato Soup'}, 
        {name: 'Tom Yum Soup'}, 
        {name: 'Fish Soup'}, 
        {name: 'Sichuan Spicy Soup'}, 
        {name: 'Beef Tallow Flavor Soup'}, 
        {name: 'Fish Maw Chicken Soup'}];
    const meats = [{name: 'Beef', img: './beef.jpg'}, 
        {name: 'Lamb'}, 
        {name: 'Chicken'}, 
        {name: 'Pork'}];
    const seafood = [{name: 'Shrimp'}, 
        {name: 'Crabstick'}, 
        {name: 'Squid'}, 
        {name: 'Blue Live Crab'}];
    return (
    <div className='menu-page'>
        <h1>Soup Base</h1>
        <div className='menu-soup'>
            {soups.map(soup => (
                <div className='soup'>
                    <img src={soup.img} alt='work in progress'/>
                    <h2>{soup.name}</h2>
                </div>
            ))}
        </div>
        <h1>Meat Options</h1>
        <div className='menu-meat'>
            {meats.map(meat => (
                <div className='meat'>
                    <img src={meat.img} alt='work in progress'/>
                    <h2>{meat.name}</h2>
                </div>
            ))}
        </div>
        <h1>Seafood Options</h1>
        <div className='menu-seafood'>
            {seafood.map(seafood => (
                <h2>{seafood.name}</h2>
            ))}
        </div>
    </div>
    );
}

export default ReviewPage;