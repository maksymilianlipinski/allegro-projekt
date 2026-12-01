import { useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    nazwa: 'Słuchawki bezprzewodowe JBL Tune 770NC',
    opis: 'Wygodne słuchawki nauszne z aktywną redukcją hałasu. Długi czas pracy na baterii i miękkie nauszniki sprawdzą się w podróży, pracy i podczas słuchania muzyki.',
    Cena: 249,
    staraCena: 329,
    ocena: '4,9',
    liczbaOpinii: 284,
    dostawa: 'jutro',
    kategoria: 'Elektronika',
    zdjecie: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Bestseller',
  },
  {
    id: 2,
    nazwa: 'Zegarek minimalistyczny Klasyczny',
    opis: 'Ponadczasowy zegarek z czytelną tarczą i wygodnym paskiem. Prosty design pasuje zarówno do codziennych ubrań, jak i bardziej eleganckich okazji.',
    Cena: 189,
    staraCena: null,
    ocena: '4,8',
    liczbaOpinii: 96,
    dostawa: 'jutro',
    kategoria: 'Moda',
    zdjecie: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Okazja',
  },
  {
    id: 3,
    nazwa: 'Sneakersy miejskie — na co dzień',
    opis: 'Lekkie sneakersy do codziennego noszenia. Uniwersalny fason łatwo połączyć z ulubionymi ubraniami, a miękka wkładka zapewnia komfort podczas spacerów.',
    Cena: 219,
    staraCena: 279,
    ocena: '4,7',
    liczbaOpinii: 152,
    dostawa: 'śr. 3 gru.',
    kategoria: 'Moda',
    zdjecie: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85',
    etykieta: null,
  },
  {
    id: 4,
    nazwa: 'Lampa stołowa z naturalnym abażurem',
    opis: 'Lampa stołowa z abażurem inspirowanym naturalnymi materiałami. Daje przyjemne, rozproszone światło i dobrze sprawdzi się na stoliku nocnym lub biurku.',
    Cena: 159,
    staraCena: null,
    ocena: '5,0',
    liczbaOpinii: 41,
    dostawa: 'jutro',
    kategoria: 'Dom i ogród',
    zdjecie: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Nowość',
  },
  {
    id: 5,
    nazwa: 'Głośnik Bluetooth JBL Flip 6',
    opis: 'Kompaktowy głośnik Bluetooth o mocnym, czystym brzmieniu. Wodoodporna konstrukcja i wytrzymała bateria sprawdzą się w domu oraz na wyjeździe.',
    Cena: 399,
    staraCena: 449,
    ocena: '4,9',
    liczbaOpinii: 318,
    dostawa: 'jutro',
    kategoria: 'Elektronika',
    zdjecie: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Bestseller',
  },
  {
    id: 6,
    nazwa: 'Kubek termiczny ze stali nierdzewnej',
    opis: 'Poręczny kubek termiczny, który pomaga utrzymać temperaturę ulubionego napoju. Szczelna pokrywka i wygodny kształt sprawdzą się w drodze do pracy.',
    Cena: 69,
    staraCena: null,
    ocena: '4,8',
    liczbaOpinii: 127,
    dostawa: 'jutro',
    kategoria: 'Dom i ogród',
    zdjecie: 'https://images.unsplash.com/photo-1517256673644-36ad11246d21?auto=format&fit=crop&w=700&q=85',
    etykieta: null,
  },
  {
    id: 7,
    nazwa: 'Plecak miejski z kieszenią na laptopa',
    opis: 'Lekki plecak na co dzień z wygodnymi, regulowanymi szelkami i osobną przegrodą na laptopa. Pomieści najpotrzebniejsze rzeczy do pracy lub na uczelnię.',
    Cena: 139,
    staraCena: 179,
    ocena: '4,7',
    liczbaOpinii: 83,
    dostawa: 'śr. 3 gru.',
    kategoria: 'Moda',
    zdjecie: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Okazja',
  },
  {
    id: 8,
    nazwa: 'Zestaw pielęgnacyjny do twarzy',
    opis: 'Codzienny zestaw do pielęgnacji twarzy z delikatnymi kosmetykami do oczyszczania i nawilżania. Dobry pomysł na odświeżenie porannej rutyny.',
    Cena: 89,
    staraCena: null,
    ocena: '4,8',
    liczbaOpinii: 64,
    dostawa: 'jutro',
    kategoria: 'Uroda',
    zdjecie: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Nowość',
  },
  {
    id: 9,
    nazwa: 'Mata do jogi antypoślizgowa',
    opis: 'Wygodna mata do ćwiczeń w domu i na zajęciach. Antypoślizgowa powierzchnia zapewnia stabilne podparcie podczas jogi, rozciągania i treningu.',
    Cena: 79,
    staraCena: 99,
    ocena: '4,9',
    liczbaOpinii: 105,
    dostawa: 'jutro',
    kategoria: 'Sport i turystyka',
    zdjecie: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=700&q=85',
    etykieta: null,
  },
  {
    id: 10,
    nazwa: 'Zestaw kaw ziarnistych, 3 x 250 g',
    opis: 'Trzy aromatyczne kawy ziarniste o różnych profilach smakowych. Zestaw pozwala odkryć ulubiony smak i sprawdzi się również jako prezent.',
    Cena: 59,
    staraCena: null,
    ocena: '4,8',
    liczbaOpinii: 212,
    dostawa: 'jutro',
    kategoria: 'Supermarket',
    zdjecie: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&q=85',
    etykieta: 'Popularny wybór',
  },
]

const categories = ['Elektronika', 'Dom i ogród', 'Moda', 'Supermarket', 'Uroda', 'Sport i turystyka']

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    cart: <><path d="M3 3h2l2.4 11.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    trash: <><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="m19 6-1 14H6L5 6" /><path d="M10 11v5M14 11v5" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function App() {
  const [view, setView] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.Cena * item.quantity, 0)
  const filteredProducts = useMemo(() => {
    const searchTerm = `${query} ${activeCategory}`.trim().toLocaleLowerCase('pl')
    if (!searchTerm) return products
    return products.filter((product) => `${product.nazwa} ${product.kategoria}`.toLocaleLowerCase('pl').includes(searchTerm))
  }, [query, activeCategory])

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...product, quantity: 1 }]
    })
  }

  function changeQuantity(id, amount) {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0))
  }

  function showHome() {
    setView('home')
    setActiveCategory('')
  }

  function openProduct(product) {
    setSelectedProduct(product)
    setView('product')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="shop-shell">
      
      <header className="site-header">
        <div className="header-main">
          <button type="button" className="wordmark" onClick={showHome} aria-label="Allegro, strona główna">allegro<span>.</span></button>
          <form className="search-box" onSubmit={(event) => { event.preventDefault(); setView('home') }}>
            <Icon name="search" size={21} />
            <input aria-label="Czego szukasz?" placeholder="Czego szukasz?" value={query} onChange={(event) => { setQuery(event.target.value); setActiveCategory('') }} />
            <button type="submit">Szukaj</button>
          </form>
          <div className="header-actions">
            <button type="button" className="header-action account-action"><Icon name="user" /><span>Moje konto</span></button>
            <button type="button" className={`header-action cart-action ${view === 'cart' ? 'selected' : ''}`} onClick={() => setView('cart')} aria-label={`Koszyk, ${cartCount} produktów`}><span className="cart-icon"><Icon name="cart" />{cartCount > 0 && <b>{cartCount}</b>}</span><span>Koszyk</span></button>
          </div>
        </div>
        <nav className="category-nav" aria-label="Kategorie produktów">
          <button className="all-categories" type="button" onClick={showHome}><span className="menu-lines">☰</span> Wszystkie kategorie</button>
          {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? 'nav-active' : ''} onClick={() => { setActiveCategory(category); setQuery(''); setView('home') }}>{category}</button>)}
        </nav>
      </header>

      <main className="main-content">
        {view === 'home' ? (
          <>
            <section className="hero-banner">
              <div className="hero-copy">
                <span className="eyebrow">ALLEGRO DAYS · DO 1 GRUDNIA</span>
                <h1>Małe rzeczy.<br />Wielka radość.</h1>
                <p>Znajdź coś, co poprawi Ci dzień. Dobre okazje czekają.</p>
                <button type="button" className="hero-button" onClick={() => document.getElementById('oferty').scrollIntoView({ behavior: 'smooth' })}>Odkryj okazje <Icon name="arrow" size={18} /></button>
              </div>
              <div className="hero-art" aria-label="Słuchawki na tle kolorowej kompozycji">
                <div className="hero-sun" />
                <div className="hero-orbit" />
                <img src={products[0].zdjecie} alt="Słuchawki JBL" />
                <span className="hero-price">od <strong>249 zł</strong></span>
              </div>
              <div className="hero-pagination"><span className="current" /><span /><span /><span /></div>
            </section>

            <section className="benefits" id="benefits" aria-label="Korzyści zakupów">
              <div><span className="benefit-mark delivery-mark"><Icon name="check" size={16} /></span><span><strong>Darmowa dostawa</strong><small>z Allegro Smart!</small></span></div>
              <div><span className="benefit-mark return-mark">30</span><span><strong>Zwrot do 30 dni</strong><small>bez zbędnych formalności</small></span></div>
              <div><span className="benefit-mark pay-mark">zł</span><span><strong>Bezpieczne zakupy</strong><small>płać tak, jak lubisz</small></span></div>
              <a href="#oferty" className="benefits-link">Poznaj Allegro Smart! <Icon name="arrow" size={16} /></a>
            </section>

            <section className="product-section" id="oferty">
              <div className="section-heading"><div><span className="section-kicker">WYBRANE DLA CIEBIE</span><h2>{activeCategory || (query ? `Wyniki dla: ${query}` : 'Odkryj dobre okazje')}</h2></div><button type="button" className="see-all" onClick={() => { setQuery(''); setActiveCategory('') }}>Zobacz wszystkie <Icon name="arrow" size={17} /></button></div>
              {filteredProducts.length ? <div className="product-grid">{filteredProducts.map((product) => <article className="product-card" key={product.id}>
                {product.etykieta && <span className="product-badge">{product.etykieta}</span>}
                <button type="button" className="product-image" onClick={() => openProduct(product)} aria-label={`Zobacz produkt: ${product.nazwa}`}><img src={product.zdjecie} alt={product.nazwa} loading="lazy" /></button>
                <div className="product-info"><button type="button" className="product-title-button" onClick={() => openProduct(product)}>{product.nazwa}</button><p className="rating"><span>★</span> {product.ocena} <small>({product.liczbaOpinii})</small></p><div className="price-line"><strong>{product.Cena.toFixed(2).replace('.', ',')} zł</strong>{product.staraCena && <del>{product.staraCena.toFixed(2).replace('.', ',')} zł</del>}</div><p className="delivery"><span /> Dostawa {product.dostawa}</p><button type="button" className="add-button" onClick={() => addToCart(product)}>Dodaj do koszyka <Icon name="plus" size={17} /></button></div>
              </article>)}</div> : <div className="no-results"><strong>Nie znaleźliśmy takich produktów</strong><span>Spróbuj wpisać inną nazwę lub sprawdź nasze kategorie.</span><button type="button" onClick={() => { setQuery(''); setActiveCategory('') }}>Wyczyść wyszukiwanie</button></div>}
            </section>
          </>
        ) : view === 'product' && selectedProduct ? (
          <section className="product-detail">
            <div className="detail-breadcrumb"><button type="button" onClick={showHome}>Strona główna</button><span>/</span><button type="button" onClick={() => { setActiveCategory(selectedProduct.kategoria); setView('home') }}>{selectedProduct.kategoria}</button><span>/</span><span>{selectedProduct.nazwa}</span></div>
            <div className="detail-layout">
              <div className="detail-image"><img src={selectedProduct.zdjecie} alt={selectedProduct.nazwa} /></div>
              <div className="detail-copy">
                {selectedProduct.etykieta && <span className="product-badge detail-badge">{selectedProduct.etykieta}</span>}
                <span className="section-kicker">{selectedProduct.kategoria.toLocaleUpperCase('pl')}</span>
                <h1>{selectedProduct.nazwa}</h1>
                <p className="rating"><span>★</span> {selectedProduct.ocena} <small>({selectedProduct.liczbaOpinii} opinii)</small></p>
                <div className="detail-price"><strong>{selectedProduct.Cena.toFixed(2).replace('.', ',')} zł</strong>{selectedProduct.staraCena && <del>{selectedProduct.staraCena.toFixed(2).replace('.', ',')} zł</del>}</div>
                <p className="detail-description">{selectedProduct.opis}</p>
                <p className="detail-delivery"><span /> Dostawa {selectedProduct.dostawa}</p>
                <button type="button" className="detail-add-button" onClick={() => addToCart(selectedProduct)}>Dodaj do koszyka <Icon name="cart" size={19} /></button>
                <button type="button" className="detail-back-button" onClick={showHome}>← Wróć do ofert</button>
              </div>
            </div>
          </section>
        ) : (
          <section className="cart-page">
            <div className="cart-title-row"><div><span className="section-kicker">TWOJE ZAKUPY</span><h1>Koszyk <span>({cartCount})</span></h1></div><button type="button" className="continue-shopping" onClick={showHome}><span>←</span> Wróć do zakupów</button></div>
            {cart.length === 0 ? <div className="empty-cart"><div className="empty-cart-icon"><Icon name="cart" size={38} /></div><h2>Twój koszyk czeka na zakupy</h2><p>Dodaj do niego to, co wpadło Ci w oko.</p><button type="button" className="primary-button" onClick={showHome}>Przejdź do strony głównej <Icon name="arrow" size={18} /></button></div> : <div className="cart-layout">
              <div className="cart-items"><div className="cart-items-heading"><strong>Produkty</strong><span>Wysyłka z Polski</span></div>{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.zdjecie} alt={item.nazwa} /><div className="cart-item-details"><strong>{item.nazwa}</strong><span className="seller-name">Sprzedaje: sklep oficjalny</span><span className="delivery cart-delivery"><span /> Dostawa {item.dostawa}</span></div><div className="quantity-control"><button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label="Zmniejsz ilość"><Icon name="minus" size={15} /></button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label="Zwiększ ilość"><Icon name="plus" size={15} /></button></div><strong className="cart-item-price">{(item.Cena * item.quantity).toFixed(2).replace('.', ',')} zł</strong><button className="remove-item" type="button" onClick={() => setCart((items) => items.filter((product) => product.id !== item.id))} aria-label={`Usuń ${item.nazwa}`}><Icon name="trash" size={18} /></button></article>)}</div>
              <aside className="order-summary"><h2>Podsumowanie</h2><div className="summary-row"><span>Wartość produktów</span><span>{cartTotal.toFixed(2).replace('.', ',')} zł</span></div><div className="summary-row"><span>Dostawa</span><span className="free-delivery">za darmo</span></div><div className="summary-total"><span>Do zapłaty</span><strong>{cartTotal.toFixed(2).replace('.', ',')} zł</strong></div><button type="button" className="checkout-button">Dostawa i płatność <Icon name="arrow" size={18} /></button><p className="secure-note"><Icon name="check" size={15} /> Bezpieczne zakupy z Allegro</p></aside>
            </div>}
          </section>
        )}
      </main>
      <footer className="site-footer"><span className="wordmark footer-logo">allegro<span>.</span></span><span>Wygodne zakupy zaczynają się tutaj.</span><span>© 2026 Allegro</span></footer>
    </div>
  )
}

export default App
