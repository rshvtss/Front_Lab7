import React from 'react';
import './App.css';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';

const goodsData = [
    { id: 1, name: 'Apple iPhone 14', price: 29999, image: 'https://media.extra.com/s/aurora/100322230_800/Apple-iPhone-14-Pro-Max%2C-5G%2C-128GB%2C-Space-Black?locale=en-GB,en-*,*' },
    { id: 2, name: 'Samsung Galaxy S23', price: 27500, image: 'https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/04/samsung-galaxy-s23-ultra-square.jpg' },
    { id: 3, name: 'Sony WH-1000XM5', price: 11000, image: 'https://i5.walmartimages.com/seo/Sony-WH-1000XM5-The-Best-Wireless-Noise-Canceling-Headphones-Black_7384c879-1d54-47e8-9876-1d7adadcf0a5.542c245c25d295b30fa5820eacea4450.jpeg' },
    { id: 4, name: 'MacBook Air M2', price: 49999, image: 'https://tse1.mm.bing.net/th/id/OIP.lnR53vTVc7mMrpTBosaC1AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 5, name: 'PlayStation 5', price: 22500, image: 'https://tse4.mm.bing.net/th/id/OIP.pqnfw6J167wrHqijwOaz8wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 6, name: 'GoPro Hero 11', price: 16000, image: 'https://th.bing.com/th/id/R.b42737e2af635f695923302fa2525bdd?rik=EBb0dOBGlic%2bhA&pid=ImgRaw&r=0' },
];

function App() {
    return (
        <div className="App">
            <Header />
            <Content />
            <Image />

            <hr style={{ margin: '40px 0' }} />

            <section>
                <h3 style={{ textAlign: 'center' }}>Галерея товарів</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {goodsData.map(item => (
                        <GoodsCard
                            key={item.id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default App;