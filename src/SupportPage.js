import React, { useState } from "react";
import "./App.css";

const SupportPage = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", category: "", message: "" });
  
  const toggleFaq = (index) => setActiveFaq(activeFaq === index ? null : index);
  const handleInputChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ваше сообщение отправлено!");
    setFormData({ name: "", email: "", phone: "", category: "", message: "" });
  };
  
  const faqItems = [
    { question: "Как узнать статус моего заказа?", answer: "Вы можете отследить статус заказа в личном кабинете или связаться с нами по телефону." },
    { question: "Какие способы оплаты принимаются?", answer: "Банковские карты (Visa, MasterCard), онлайн-платежи через ЕРИП, наличные при получении." },
    { question: "Сколько времени занимает доставка?", answer: "Доставка по Минску - 1-2 дня, по другим городам - 2-4 рабочих дня." },
    { question: "Какая гарантия на часы Casio?", answer: "Официальная гарантия Casio составляет 12 месяцев на все модели часов." },
    { question: "Как заменить батарейку в часах?", answer: "Рекомендуем обращаться в авторизованные сервисные центры Casio." },
    { question: "Можно ли вернуть товар?", answer: "Да, в течение 14 дней с момента покупки при сохранении товарного вида." }
  ];
  
  const serviceCenters = [
    { city: "Минск", address: "ул. Притыцкого, 29, ТЦ \"Тивали\", 2 этаж", phone: "+375 (29) 111-22-33", hours: "10:00 - 20:00 (Пн-Сб)" },
    { city: "Минск", address: "пр-т Независимости, 179, ТЦ \"Спектр\"", phone: "+375 (29) 444-55-66", hours: "10:00 - 19:00 (Пн-Сб)" },
    { city: "Минск", address: "ул. Кальварийская, 24, ТЦ \"Корона\"", phone: "+375 (29) 777-88-99", hours: "10:00 - 19:00 (Пн-Сб)" }
  ];
  
  return (
    <div className="page wrap page-support">
      <h2 className="section-title">Поддержка клиентов</h2>
      
      <div className="support-grid">
        <div className="support-card">
          <div className="support-icon">📞</div>
          <div className="support-content">
            <h3>Телефонная поддержка</h3>
            <div className="description">Наши специалисты готовы ответить на ваши вопросы</div>
            <div className="contact-info">
              <div className="phone">+375 (29) 123-45-67</div>
              <div>Пн-Пт: 9:00 - 20:00</div>
              <div>Сб-Вс: 10:00 - 18:00</div>
            </div>
          </div>
          <button className="support-button">Позвонить</button>
        </div>
        
        <div className="support-card">
          <div className="support-icon">✉️</div>
          <div className="support-content">
            <h3>Электронная почта</h3>
            <div className="description">Отправьте нам письмо с вашим вопросом</div>
            <div className="contact-info">
              <div className="email">support@casio.by</div>
              <div>Обычно отвечаем в течение 24 часов</div>
            </div>
          </div>
          <button className="support-button">Написать</button>
        </div>
        
        <div className="support-card">
          <div className="support-icon">💬</div>
          <div className="support-content">
            <h3>Онлайн-чат</h3>
            <div className="description">Чат с оператором в реальном времени</div>
            <div className="contact-info">
              <div>Доступен с 10:00 до 20:00</div>
              <div>Быстрые ответы на ваши вопросы</div>
            </div>
          </div>
          <button className="support-button">Открыть чат</button>
        </div>
      </div>
      
      <div className="faq-section">
        <h3>Часто задаваемые вопросы (FAQ)</h3>
        <div className="faq-grid">
          {faqItems.map((item, index) => (
            <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(index)}>
                {item.question}
                <span className="faq-toggle">{activeFaq === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">{item.answer}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="contact-form-section">
        <h3>Форма обратной связи</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ваше имя *</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Иван Иванов" />
          </div>
          <div className="form-group">
            <label>Электронная почта *</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="example@mail.com" />
          </div>
          <div className="form-group">
            <label>Телефон</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+375 (29) 123-45-67" />
          </div>
          <div className="form-group">
            <label>Тема обращения</label>
            <select name="category" value={formData.category} onChange={handleInputChange}>
              <option value="">Выберите тему</option>
              <option value="order">Вопрос по заказу</option>
              <option value="delivery">Доставка и оплата</option>
              <option value="warranty">Гарантия и ремонт</option>
              <option value="other">Другое</option>
            </select>
          </div>
          <div className="form-group">
            <label>Сообщение *</label>
            <textarea name="message" value={formData.message} onChange={handleInputChange} required placeholder="Опишите ваш вопрос..." />
          </div>
          <button type="submit" className="submit-button">Отправить сообщение</button>
        </form>
      </div>
      
      <div className="support-card">
        <div className="support-icon">📍</div>
        <h3>Сервисные центры</h3>
        <p>Найдите ближайший авторизованный сервисный центр Casio</p>
        <div className="service-centers">
          {serviceCenters.map((center, index) => (
            <div key={index} className="service-center">
              <h4>{center.city}</h4>
              <p>📍 {center.address}</p>
              <p>📞 {center.phone}</p>
              <p>🕒 {center.hours}</p>
            </div>
          ))}
        </div>
        <button className="support-button">Показать на карте</button>
      </div>
    </div>
  );
};

export default SupportPage;