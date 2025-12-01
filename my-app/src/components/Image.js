import React, { useState } from 'react';
import cityImg from '../imgs/varash.jpg';

function Image() {
    const [imageExists, setImageExists] = useState(true);
    const [scale, setScale] = useState(100);
    const [widthPx, setWidthPx] = useState(600);

    const addImage = () => {
        if (!imageExists) {
            setImageExists(true);
            setWidthPx(600);
        }
    };

    const increaseImage = () => {
        if (imageExists) {
            setWidthPx(prev => prev * 1.2);
        }
    };

    const decreaseImage = () => {
        if (imageExists) {
            setWidthPx(prev => prev * 0.8);
        }
    };

    const deleteImage = () => {
        setImageExists(false);
    };

    return (
        <section>
            <h3>Фото міста</h3>
            <div style={{ minHeight: '300px' }}>
                {imageExists && (
                    <a href="https://www.varashmtg.gov.ua/" target="_blank" rel="noopener noreferrer">
                        <img
                            src={cityImg}
                            alt="Фото міста"
                            style={{ width: `${widthPx}px`, maxWidth: '100%', height: 'auto', transition: 'width 0.3s' }}
                        />
                    </a>
                )}
            </div>

            <div style={{ marginTop: '10px' }}>
                <button onClick={addImage}>Додати</button>
                <button onClick={increaseImage}>Збільшити</button>
                <button onClick={decreaseImage}>Зменшити</button>
                <button onClick={deleteImage}>Видалити</button>
            </div>
        </section>
    );
}

export default Image;