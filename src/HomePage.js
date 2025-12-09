import React from "react";
import "./App.css";

const PRODUCTS = [
  { id: 1, title: "Baby-G BGA-290", price: "€129", img: "/images/290.jpg", category: "Baby-G", desc: "Яркие и женственные Baby-G с подсветкой и водонепроницаемостью 100 м" },
  { id: 10, title: "Baby-G BGD-5600", price: "€159", img: "/images/BGD.jpg", category: "Baby-G", desc: "Классический квадратный дизайн в компактном женском размере" },
  { id: 11, title: "Baby-G MSG-S500", price: "€199", img: "/images/S500.jpg", category: "Baby-G", desc: "Элегантные металлические часы с сапфировым стеклом" },
  { id: 2, title: "Casio Classic MQ-24", price: "€190", img: "/images/MQ-24.jpg", category: "Classic", desc: "Минималистичные классические часы с тонким корпусом" },
];

const HomePage = () => {
  const featured = PRODUCTS.slice(0, 4); 
  
  return (
    <div className="page page-home">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <h1>Официальный каталог Casio</h1>
            <p>Качество, надёжность и технологии — с 1946 года.</p>
            <p>
              В нашем официальном каталоге Casio представлены лучшие модели часов для любого стиля и образа жизни. 
              От классических моделей до профессиональных спортивных часов — все они созданы с вниманием к деталям, 
              инновационными технологиями и долговечностью. Ознакомьтесь с ассортиментом и выберите идеальные часы для себя.
            </p>
            <p>
              Каталог регулярно обновляется с учётом новинок и специальных серий, чтобы вы всегда могли быть в курсе последних моделей Casio.
            </p>
          </div>
          <div className="hero-img">
            <img src="/images/promo-1.jpg" alt="promo" />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="section-title">Новинки</h2>
        <div className="grid products-grid">
          {featured.map(p => (
            <article key={p.id} className="card">
              <div className="thumb"><img src={p.img} alt={p.title} /></div>
              <h3>{p.title}</h3>
              <p className="muted">{p.desc}</p>
              <div className="price">{p.price}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap brand-section">
        <h2>О бренде Casio</h2>
        <div className="brand-grid">
          <div className="brand-text">
            <p>Компания Casio, основанная в 1946 году, является мировым лидером в производстве инновационных часов, калькуляторов, электронных музыкальных инструментов и другой электроники.</p>
            <p>В часовой индустрии Casio известна своими инновациями: солнечными батареями, радиосинхронизацией времени, ударопрочными корпусами и водозащитой.</p>
            <p>Casio активно поддерживает устойчивое развитие и заботится о качестве материалов, чтобы каждая модель прослужила вам долгие годы.</p>
          </div>
          <div className="brand-img">
            <img src="/images/Технологии Casio.jpg" alt="Технологии Casio" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;