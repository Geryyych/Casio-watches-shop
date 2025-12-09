import React, { useState } from "react";
import "./App.css";

const PRODUCTS = [
  { id: 1, title: "Baby-G BGA-290", price: "€129", img: "/images/290.jpg", category: "Baby-G", desc: "Яркие и женственные Baby-G с подсветкой и водонепроницаемостью 100 м" },
  { id: 10, title: "Baby-G BGD-5600", price: "€159", img: "/images/BGD.jpg", category: "Baby-G", desc: "Классический квадратный дизайн в компактном женском размере" },
  { id: 11, title: "Baby-G MSG-S500", price: "€199", img: "/images/S500.jpg", category: "Baby-G", desc: "Элегантные металлические часы с сапфировым стеклом" },
  { id: 2, title: "Casio Classic MQ-24", price: "€190", img: "/images/MQ-24.jpg", category: "Classic", desc: "Минималистичные классические часы с тонким корпусом" },
  { id: 12, title: "Casio A158WA", price: "€49", img: "/images/A158.jpg", category: "Classic", desc: "Ретро-часы в стальном браслете с подсветкой" },
  { id: 13, title: "Casio F-91W", price: "€39", img: "/images/F-91.jpg", category: "Classic", desc: "Легендарная модель с будильником и секундомером" },
  { id: 3, title: "Edifice ECB-10D", price: "€199", img: "/images/ECB-10D.jpg", category: "Edifice", desc: "Хронографы для делового образа с Bluetooth" },
  { id: 4, title: "Edifice EFR-S108D", price: "€179", img: "/images/Edifice EFR-S108D.jpeg", category: "Edifice", desc: "Тонкие и технологичные часы для офиса" },
  { id: 14, title: "Edifice EQB-2000", price: "€349", img: "/images/EQB.jpg", category: "Edifice", desc: "Премиум-модель с радиоуправлением и сапфировым стеклом" },
  { id: 5, title: "G-Shock DW-5600", price: "€99", img: "/images/G-Shock DW5600.jpeg", category: "G-Shock", desc: "Ударопрочные, легендарная квадратная модель" },
  { id: 6, title: "G-Shock GA-2100", price: "€129", img: "/images/2100.jpg", category: "G-Shock", desc: "Современный дизайн 'CasiOak' с аналоговым циферблатом" },
  { id: 9, title: "G-Shock MTG-B1000", price: "€499", img: "/images/B1000.jpg", category: "G-Shock", desc: "Премиум-хронограф с металлическим корпусом и GPS" },
  { id: 7, title: "G-Shock GA-2100 Camo Edition", price: "€249", img: "/images/Limited Edition GA-2100.jpg", category: "Limited", desc: "Коллекционное издание с камуфляжным дизайном" },
  { id: 15, title: "G-Shock Frogman 30th Anniversary", price: "€799", img: "/images/GW.jpg", category: "Limited", desc: "Юбилейная дайверская модель с титановым корпусом" },
  { id: 16, title: "Casio A1000MA", price: "€299", img: "/images/A1000.jpg", category: "Limited", desc: "Лимитированный выпуск в золотом покрытии" },
  { id: 8, title: "Casio Pro Trek PRG-270", price: "€299", img: "/images/270.jpg", category: "Pro Trek", desc: "Часы для активного отдыха и туризма с барометром" },
  { id: 17, title: "Pro Trek PRW-3500", price: "€399", img: "/images/PRO.jpg", category: "Pro Trek", desc: "Солнечная батарея, GPS-гид, термометр и высотомер" },
  { id: 18, title: "Pro Trek PRT-B50", price: "€249", img: "/images/PRT.jpg", category: "Pro Trek", desc: "Умные часы для треккинга с сенсорным экраном" },
];

const CatalogPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  
  const handleSearch = (e) => setSearch(e.target.value);
  const handleCategory = (cat) => setCategory(cat);
  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    alert(`${product.title} добавлен в корзину!`);
  };
  
  const filtered = () => PRODUCTS.filter(p => 
    (category === "All" || p.category === category) && 
    p.title.toLowerCase().includes(search.toLowerCase())
  );
  
  const cats = ["All", "Baby-G", "Classic", "Edifice", "G-Shock", "Limited", "Pro Trek"];
  const list = filtered();
  
  return (
    <div className="page wrap page-catalog">
      <h2 className="section-title">Каталог {cartItems.length > 0 && `(в корзине: ${cartItems.length})`}</h2>
      <div className="catalog-top">
        <div className="search">
          <input placeholder="Поиск по названию..." value={search} onChange={handleSearch} />
        </div>
        <div className="categories">
          {cats.map(c => (
            <button key={c} className={`cat-btn ${category === c ? "active" : ""}`} onClick={() => handleCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid products-grid catalog-grid">
        {list.length === 0 && <div className="no-results">Товаров не найдено</div>}
        {list.map(p => (
          <article key={p.id} className="card">
            <div className="card-content">
              <div className="thumb"><img src={p.img} alt={p.title} /></div>
              <h3>{p.title}</h3>
              <p className="muted">{p.desc}</p>
            </div>
            <div className="card-bottom">
              <div className="price">{p.price}</div>
              <button className="buy" onClick={() => handleAddToCart(p)}>Купить</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default CatalogPage;