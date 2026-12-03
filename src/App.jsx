import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Favorites from './pages/Favorites';
import About from './pages/About';
import Contact from './pages/Contact';

const translations = {
  uz: {
    nav: { home: 'Bosh sahifa', menu: 'Menyu', favorites: 'Sevimlilar', about: 'Biz haqimizda', contact: 'Aloqa' },
    home: { heroTitle: 'Haqiqiy Italyancha Pitsa Ta’mi', heroSub: 'Issiq tandirdan yangi uzilgan, sarxil masalliqlardan tayyorlangan mazali pitsalar.', cta: 'Menyuni ko‘rish', featured: 'Eng mashhur pitsalar' },
    menu: { all: 'Barchasi' },
    card: { addFav: 'Sevimlilarga', removeFav: 'O‘chirish' },
    fav: { empty: 'Sevimli pitsalar ro‘yxati hozircha bo‘sh.' },
    about: { title: 'Bella Pizza Haqida', desc: 'Biz maxsus retsept bo‘yicha tayyorlangan xamir, 100% tabiiy motsarella pishlog‘i va yangi sabzavotlardan foydalanamiz.', delivery: 'Tezkor yetkazib berish', varieties: 'Hilma-xil pitsalar', fresh: 'Yangi masalliqlar' },
    contact: { title: 'Stol band qilish yoki savol berish', name: 'Ismingiz', phone: 'Telefon raqamingiz', msg: 'Manzil yoki xabaringiz', send: 'Yuborish', success: 'So‘rovingiz qabul qilindi! Tez orada bog‘lanamiz.' },
    footer: { desc: 'Eng mazali va issiq pitsalar restorani. Tez va sifatli yetkazib berish.', pages: 'Sahifalar', contactTitle: 'Kontaktlar', rights: 'Barcha huquqlar himoyalangan.' }
  },
  ru: {
    nav: { home: 'Главная', menu: 'Меню', favorites: 'Избранное', about: 'О нас', contact: 'Контакты' },
    home: { heroTitle: 'Настоящий Вкус Итальянской Пиццы', heroSub: 'Горячая пицца прямо из печи, приготовленная из свежайших ингредиентов.', cta: 'Смотреть меню', featured: 'Популярные пиццы' },
    menu: { all: 'Все' },
    card: { addFav: 'В избранное', removeFav: 'Удалить' },
    fav: { empty: 'Список избранных пицц пока пуст.' },
    about: { title: 'О ресторане Bella Pizza', desc: 'Мы используем фирменное тесто, 100% натуральный сыр моцарелла и отборные свежие продукты.', delivery: 'Быстрая доставка', varieties: 'Видов пиццы', fresh: 'Свежие продукты' },
    contact: { title: 'Забронировать стол или написать нам', name: 'Ваше имя', phone: 'Ваш телефон', msg: 'Адрес или сообщение', send: 'Отправить', success: 'Ваш запрос принят! Мы скоро свяжемся с вами.' },
    footer: { desc: 'Ресторан самой вкусной и горячей пиццы. Быстрая доставка.', pages: 'Страницы', contactTitle: 'Контакты', rights: 'Все права защищены.' }
  },
  eng: {
    nav: { home: 'Home', menu: 'Menu', favorites: 'Favorites', about: 'About', contact: 'Contact' },
    home: { heroTitle: 'Authentic Taste of Italian Pizza', heroSub: 'Freshly baked hot pizzas made with premium ingredients straight from the oven.', cta: 'Explore Menu', featured: 'Popular Pizzas' },
    menu: { all: 'All' },
    card: { addFav: 'Add to Favorites', removeFav: 'Remove' },
    fav: { empty: 'Your favorite pizzas list is currently empty.' },
    about: { title: 'About Bella Pizza', desc: 'We craft our signature dough daily using 100% natural mozzarella cheese and fresh farm vegetables.', delivery: 'Fast Delivery', varieties: 'Pizza Varieties', fresh: 'Fresh Ingredients' },
    contact: { title: 'Book a Table or Contact Us', name: 'Your Name', phone: 'Phone Number', msg: 'Address or Message', send: 'Send', success: 'Request received! We will contact you shortly.' },
    footer: { desc: 'The finest hot pizza restaurant with fast delivery.', pages: 'Pages', contactTitle: 'Contacts', rights: 'All rights reserved.' }
  },
  it: {
    nav: { home: 'Home', menu: 'Menù', favorites: 'Preferiti', about: 'Chi siamo', contact: 'Contatti' },
    home: { heroTitle: 'Il Vero Gusto della Pizza Italiana', heroSub: 'Pizze calde appena sfornate preparate con ingredienti freschi e genuini.', cta: 'Vedi il Menù', featured: 'Pizze Popolari' },
    menu: { all: 'Tutte' },
    card: { addFav: 'Ai Preferiti', removeFav: 'Rimuovi' },
    fav: { empty: 'La tua lista delle pizze preferite è vuota.' },
    about: { title: 'Chi è Bella Pizza', desc: 'Prepariamo il nostro impasto artigianale ogni giorno con mozzarella 100% naturale e ingredienti freschi.', delivery: 'Consegna Veloce', varieties: 'Tipi di Pizza', fresh: 'Ingredienti Freschi' },
    contact: { title: 'Prenota un Tavolo o Contattaci', name: 'Il tuo nome', phone: 'Numero di telefono', msg: 'Indirizzo o messaggio', send: 'Invia', success: 'Richiesta ricevuta! Ti contatteremo presto.' },
    footer: { desc: 'Il miglior ristorante di pizza calda con consegna rapida.', pages: 'Pagine', contactTitle: 'Contatti', rights: 'Tutti i diritti riservati.' }
  }
};

const pizzasData = [
  {
    id: 1,
    category: 'Classic',
    name: 'Margherita',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    desc: {
      uz: 'Maxsus pomidor sousi, cho‘ziluvchan motsarella pishlog‘i va yangi rayhon barglari.',
      ru: 'Фирменный томатный соус, тянущийся сыр моцарелла и свежие листья базилика.',
      eng: 'Signature tomato sauce, stretchy mozzarella cheese, and fresh basil leaves.',
      it: 'Salsa di pomodoro artigianale, mozzarella filante e foglie di basilico fresco.'
    }
  },
  {
    id: 2,
    category: 'Meat',
    name: 'Pepperoni',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
    desc: {
      uz: 'Qarsildoq dudlangan kolbasa bo‘laklari, motsarella pishlog‘i va pomidor sousi.',
      ru: 'Хрустящие ломтики копчёной пепперони, сыр моцарелла и томатный соус.',
      eng: 'Crispy smoked pepperoni slices, melted mozzarella cheese, and tomato sauce.',
      it: 'Fette croccanti di salame piccante, mozzarella fusa e salsa di pomodoro.'
    }
  },
  {
    id: 3,
    category: 'Cheese',
    name: 'Quattro Formaggi (4 Pishloq)',
    price: 92000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    desc: {
      uz: 'Motsarella, parmezan, chedder va dor-blyu pishloqlarining qaymoqli uyg‘unligi.',
      ru: 'Сливочное сочетание четырёх сыров: моцарелла, пармезан, чеддер и дорблю.',
      eng: 'Creamy blend of four cheeses: mozzarella, parmesan, cheddar, and blue cheese.',
      it: 'Cremosa combinazione di quattro formaggi: mozzarella, parmigiano, cheddar e gorgonzola.'
    }
  },
  {
    id: 4,
    category: 'Spicy',
    name: 'Diavola (Achchiq)',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80',
    desc: {
      uz: 'Achchiq xalapenyo qalampiri, mol go‘shti, pepperoni va maxsus achchiq sous.',
      ru: 'Острый перец халапеньо, говядина, пепперони и пикантный томатный соус.',
      eng: 'Spicy jalapeño peppers, beef, pepperoni, and zesty chili tomato sauce.',
      it: 'Peperoncini jalapeño piccanti, manzo, salame piccante e salsa speciale.'
    }
  },
  {
    id: 5,
    category: 'Meat',
    name: 'BBQ Chicken',
    price: 82000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    desc: {
      uz: 'Grilda pishgan tovuq filesi, barbekyu sousi, qizil piyoz va motsarella.',
      ru: 'Куриное филе на гриле, соус барбекю, красный лук и сыр моцарелла.',
      eng: 'Grilled chicken breast, smoky BBQ sauce, red onions, and mozzarella.',
      it: 'Filetto di pollo alla griglia, salsa barbecue, cipolla rossa e mozzarella.'
    }
  }
];

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'uz');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('pizza_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('pizza_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const t = translations[lang];

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <style>{`
          body {
            margin: 0;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background-color: ${theme === 'dark' ? '#120e0e' : '#f9fafb'};
            color: ${theme === 'dark' ? '#f9fafb' : '#111827'};
            transition: background-color 0.25s ease, color 0.25s ease;
          }
          .app-wrapper {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        `}</style>

        <Header
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          favCount={favorites.length}
          t={t}
        />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home pizzas={pizzasData} favorites={favorites} toggleFav={toggleFav} theme={theme} t={t} lang={lang} />} />
            <Route path="/menu" element={<Menu pizzas={pizzasData} favorites={favorites} toggleFav={toggleFav} theme={theme} t={t} lang={lang} />} />
            <Route path="/favorites" element={<Favorites pizzas={pizzasData} favorites={favorites} toggleFav={toggleFav} theme={theme} t={t} lang={lang} />} />
            <Route path="/about" element={<About theme={theme} t={t} />} />
            <Route path="/contact" element={<Contact theme={theme} t={t} />} />
          </Routes>
        </main>

        <Footer theme={theme} t={t} />
      </div>
    </BrowserRouter>
  );
}