import React from 'react';

function GoodsCard(props) {
    const { image, name, price } = props;

   const cardStyle = {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        margin: '10px',
        width: '200px',
        height: '300px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
    };

    const imgStyle = {
        width: '100%',
        height: '160px',
        objectFit: 'contain',
        borderRadius: '4px',
        marginBottom: '10px'
    };

    return (
        <div style={cardStyle}>
            <img src={image} alt={name} style={imgStyle} />

            <div>
                <h4 style={{ margin: '10px 0' }}>{name}</h4>
                <p>Ціна: <b>{price} грн</b></p>
            </div>
        </div>
    );
}

export default GoodsCard;