import './C4.css';
import image3 from '../timComp/backgroundImage.png';

export default function C4() {
  const cards = [
    {
      id: 1,
      title: '01. Исследование и упаковка',
      text: 'Lorem Ipsum - это текст-рыба, часто используемый в печати и веб-дизайне.',
    },
    {
      id: 2,
      title: '02. Разработка',
      text: 'Lorem Ipsum - это текст-рыба, часто используемый в печати и веб-дизайне.',
    },
    {
      id: 3,
      title: '03. Дизайн',
      text: 'Lorem Ipsum - это текст-рыба, часто используемый в печати и веб-дизайне.',
    },
  ];

  return (
    <>
      <section className="c4">
        <div className="container">
          <div className="header">
            <h2>Наши работы, на которых мы специализируемся</h2>
            <button>Все услуги</button>
          </div>
          <div className="cards">
            {cards.map((card) => (
              <div className="card" key={card.id}>
                <img src={image3} alt={card.title} />

                <div className="card-body">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <a href="/">Подробнее</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
