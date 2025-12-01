import React, { Component } from 'react';

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isFirstElementActive: false,
            isSecondElementActive: false
        };
    }

    toggleFirstElement = () => {
        this.setState(prevState => ({
            isFirstElementActive: !prevState.isFirstElementActive
        }));
    };

    toggleSecondElement = () => {
        this.setState(prevState => ({
            isSecondElementActive: !prevState.isSecondElementActive
        }));
    };

    render() {
        const color1 = { backgroundColor: "#ffeb3b", color: "#000" };
        const color2 = { backgroundColor: "#4caf50", color: "#fff" };

        return (
            <div className="content-container">
                <section>
                    <h3>Хобі</h3>
                    <ul>
                        <li
                            onClick={this.toggleSecondElement}
                            style={this.state.isSecondElementActive ? color2 : {}}
                            className="interactive-li"
                        >
                            Гра на гітарі
                        </li>
                        <li>Футбол</li>
                        <li>Читання книг</li>
                    </ul>
                </section>

                <section>
                    <h3>Улюблені фільми</h3>
                    <ol>
                        <li>Hawksaw Ridge</li>
                        <li>Good Will Hunting</li>
                        <li>Se7en</li>
                    </ol>
                </section>

                <section>
                    <h3>Улюблені виконавці</h3>
                    <ul>
                        <li>Westside Gunn</li>
                        <li>Nujabes</li>
                        <li
                            onClick={this.toggleFirstElement}
                            style={this.state.isFirstElementActive ? color1 : {}}
                            className="interactive-li"
                        >
                            Freddie Gibbs
                        </li>
                    </ul>
                </section>

                <section>
                    <h3>Опис улюбленого міста</h3>
                    <p>Моє улюблене місто - Вараш (раніше Кузнецовськ), я народився тут і прожив усе своє життя.</p>
                    <p>Маленьке, але дуже комфортне для існування. До будь-якого місця у місті можна дійти пішки за 15-20 хвилин.</p>
                    <p>Вараш був заснований у 1973 році як селище при будівництві Рівненської атомної електростанції.</p>
                    <p>Спочатку він мав назву Кузнецовськ і отримав статус міста у 1981 році.</p>
                    <p>У 2016 році місту повернули історичну назву Вараш, що походить від старовинного однойменного села.</p>
                </section>
            </div>
        );
    }
}

export default Content;