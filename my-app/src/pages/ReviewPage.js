import './ReviewPage.css';

function ReviewPage() {
    const soups = [{name: 'Herbal Soup', img: './herbalsoup.jpg'}, 
        {name: 'Mushroom Soup', img: './mushroomsoup.jpg'}, 
        {name: 'Pork Bone Soup', img: './porkbonesoup.jpg'}, 
        {name: 'Tomato Soup', img: './tomatosoup.jpg'}, 
        {name: 'Tom Yum Soup', img: './tomyumsoup.jpg'}, 
        {name: 'Sichuan Spicy Soup', img: './spicysoup.jpg'}];
    const meats = [{name: 'Beef', img: './beef.jpg'}, 
        {name: 'Lamb', img: './lamb.png'}, 
        {name: 'Chicken', img: './chicken.jpg'}, 
        {name: 'Pork Belly', img: './porkbelly.jpg'}];
    const seafood = [{name: 'Shrimp', img: './shrimp.jpg'}, 
        {name: 'Crabstick', img: './crabstick.jpg'}, 
        {name: 'Squid', img: 'squid.jpg'}, 
        {name: 'Blue Live Crab', img: './crab.jpg'}];
    return (
    <div className='menu-page'>
        <h1>Soup Base</h1>
        <p>ajfwiof</p>
        <div className='menu-soup'>
            {soups.map(soup => (
                <div className='menu-item'>
                    <img src={soup.img} alt='work in progress'/>
                    <h2>{soup.name}</h2>
                </div>
            ))}
        </div>
        <h1>Meat Options</h1>
        <div className='menu-meat'>
            {meats.map(meat => (
                <div className='menu-item'>
                    <img src={meat.img} alt='work in progress'/>
                    <h2>{meat.name}</h2>
                </div>
            ))}
        </div>
        <h1>Seafood Options</h1>
        <div className='menu-seafood'>
            {seafood.map(seafood => (
                <div className='menu-item'>
                    <img src={seafood.img} alt='work in progress'/>
                    <h2>{seafood.name}</h2>
                </div>
            ))}
        </div>
    </div>
    );
}

export default ReviewPage;