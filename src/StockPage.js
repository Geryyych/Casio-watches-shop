import React, { useState, useEffect } from "react";
import "./App.css";

const StockPage = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 12, minutes: 30, seconds: 45 });
  const [promoCode, setPromoCode] = useState("");
  const [usedPromoCodes, setUsedPromoCodes] = useState([]);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  const handleActivatePromo = () => {
    if (promoCode.trim()) {
      setUsedPromoCodes(prev => [...prev, promoCode]);
      setPromoCode("");
      alert(`Промокод "${promoCode}" активирован!`);
    }
  };
  
  const stocks = [
    { id: 1, title: "Скидка 15% на все модели G-Shock", description: "Только в этом месяце на все ударопрочные часы.", discount: "15%", endDate: "31.12.2025", image: "/images/promo-1.jpg", category: "G-Shock" },
    { id: 2, title: "Распродажа Edifice", description: "До −20% на отдельные модели для делового стиля.", discount: "20%", endDate: "15.12.2025", image: "/images/promo-2.jpg", category: "Edifice" },
    { id: 3, title: "Подарочная упаковка", description: "При покупке от 100€ — фирменная упаковка в подарок.", discount: "Бесплатно", endDate: "30.11.2025", image: "/images/promo-3.jpg", category: "All" },
    { id: 4, title: "Black Friday Спецпредложение", description: "Скидки до 40% на классические модели.", discount: "40%", endDate: "29.11.2025", image: "/images/promo-4.jpg", category: "Classic" },
    { id: 5, title: "Кэшбэк 10% на Baby-G", description: "Вернем 10% от стоимости на следующую покупку.", discount: "10% кэшбэк", endDate: "20.12.2025", image: "/images/promo-5.jpg", category: "Baby-G" },
    { id: 6, title: "Бесплатная доставка", description: "При заказе от 150€ — доставка за наш счет.", discount: "Бесплатно", endDate: "31.12.2025", image: "/images/promo-6.jpg", category: "All" }
  ];
  
  return (
    <div className="page wrap page-stock">
      <h2 className="section-title">Акции и спецпредложения</h2>
      
      <div className="stock-banner">
        <div className="stock-timer">
          <h3>🔥 ГОРЯЧЕЕ ПРЕДЛОЖЕНИЕ 🔥</h3>
          <p>Скидка 25% на все модели Pro Trek заканчивается через:</p>
          <div className="timer">
            <div className="time-block"><span className="time-value">{timeLeft.days}</span><span className="time-label">дней</span></div>
            <div className="time-block"><span className="time-value">{timeLeft.hours}</span><span className="time-label">часов</span></div>
            <div className="time-block"><span className="time-value">{timeLeft.minutes}</span><span className="time-label">минут</span></div>
            <div className="time-block"><span className="time-value">{timeLeft.seconds}</span><span className="time-label">секунд</span></div>
          </div>
        </div>
      </div>
      
      <div className="promo-section">
        <h3>Активируйте промокод</h3>
        <div className="promo-input-group">
          <input type="text" placeholder="Введите промокод" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="promo-input" />
          <button onClick={handleActivatePromo} className="promo-button">Активировать</button>
        </div>
        <p className="promo-hint">Активировано промокодов: {usedPromoCodes.length}</p>
      </div>
      
      <div className="stock-grid">
        {stocks.map(stock => (
          <div key={stock.id} className="stock-card">
            <div className="stock-card-header">
              <span className="stock-discount">{stock.discount}</span>
              <span className="stock-category">{stock.category}</span>
            </div>
            <img src={stock.image} alt={stock.title} className="stock-image" />
            <div className="stock-card-content">
              <h3>{stock.title}</h3>
              <p>{stock.description}</p>
              <div className="stock-details">
                <span className="stock-date">До {stock.endDate}</span>
                <button className="stock-button">Подробнее</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="stock-terms">
        <h3>Условия акций</h3>
        <ul>
          <li>Скидки не суммируются с другими промокодами</li>
          <li>Акции действуют только при наличии товара на складе</li>
          <li>Возврат товаров по акции осуществляется по стандартным правилам</li>
        </ul>
      </div>
    </div>
  );
};

export default StockPage;