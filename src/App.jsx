import { useEffect, useState } from 'react';

const books = [
  {
    id: 'popol-vuh',
    number: '01',
    title: 'El Popol Vuh',
    subtitle: 'The book of the people',
    subtitleEs: 'El libro del pueblo',
    description:
      'A new doorway into the K’iche’ Maya creation story, made for reading together.',
    descriptionEs:
      'Una nueva puerta a la historia de creación maya k’iche’, para leer en compañía.',
    note: 'A K’iche’ Maya story',
    noteEs: 'Un cuento maya k’iche’',
    color: 'rose',
    artNote: 'A world taking shape from water, word, and imagination.',
  },
  {
    id: 'toh-bird',
    number: '02',
    title: 'The Toh Bird',
    subtitle: 'A Yucatec Maya tale',
    subtitleEs: 'Un cuento maya yucateco',
    description:
      'A bright-feathered bird and a quiet forest invite young readers to look a little closer.',
    descriptionEs:
      'Un ave de plumaje brillante y un bosque tranquilo invitan a mirar con más atención.',
    note: 'A story of the forest',
    noteEs: 'Un cuento del bosque',
    color: 'blue',
    artNote: 'A forest encounter, painted with room for wonder.',
  },
  {
    id: 'chaka',
    number: '03',
    title: 'The Story of Chaka',
    subtitle: 'A new story in development',
    subtitleEs: 'Un cuento nuevo en desarrollo',
    description:
      'A new picture-book story in development, made with care and an invitation to explore Maya worlds.',
    descriptionEs:
      'Un nuevo cuento ilustrado en desarrollo, creado con cuidado e invitando a explorar mundos mayas.',
    note: 'A story of belonging',
    noteEs: 'Un cuento sobre pertenecer',
    color: 'green',
    artNote: 'A new story, with room for readers to wonder.',
  },
];

const copy = {
  en: {
    announcement: 'Stories with roots. Pages made to be passed along.',
    navStories: 'The stories',
    navCulture: 'Our approach',
    navGuide: 'Meet Colibrí',
    bag: 'Book bag',
    heroEyebrow: 'An independent storybook press',
    heroTitle: <>Stories take<br /> <em>wing.</em></>,
    heroIntro:
      'A small library of illustrated stories inspired by Maya culture, mythology, nature, and traditions.',
    heroAction: 'Meet the collection',
    heroSecondary: 'How we tell stories',
    heroFoot: 'Three stories · One living world',
    heroArtTitle: 'A first light in the forest',
    heroArtNote: 'A commissioned hummingbird painting belongs here.',
    heroArtLabel: 'Hero painting',
    collectionEyebrow: 'The first collection',
    collectionTitle: <>Three stories<br /><em>to carry with you.</em></>,
    collectionIntro:
      'Made for curious children and the grown-ups who read beside them. Each book is an invitation to a world with deep roots and room to wonder.',
    artworkLabel: 'Book jacket artwork',
    artInProgress: 'Commissioned artwork in progress',
    reserve: 'Add to book bag',
    added: 'Added to bag',
    cultureEyebrow: 'A living heritage',
    cultureTitle: <>Stories are not<br /><em>things of the past.</em></>,
    cultureText:
      'Maya peoples, languages, and traditions are living and diverse. We approach each story with care, making space for its origins while welcoming young readers into the wonder of the telling.',
    cultureNote:
      'Our books are an invitation to learn—not a replacement for the voices and knowledge of Maya communities.',
    cultureArtTitle: 'Land, light, and living traditions',
    cultureArtNote: 'A place for a commissioned landscape painting.',
    landscapeLabel: 'Landscape painting',
    guideEyebrow: 'Your little story companion',
    guideTitle: <>A curious friend<br /><em>named Colibrí.</em></>,
    guideText:
      'Small, swift, and always looking closer, Colibrí will travel through the collection with young readers—pausing at a detail, asking a question, and making room for their own discoveries.',
    guideArtTitle: 'Meet Colibrí',
    guideArtNote: 'A consistent, hand-painted hummingbird character belongs here.',
    guideArtLabel: 'Colibrí character painting',
    languageMessage:
      'The Maayat’aan edition is in development with language partners. This preview remains in English.',
    yucatecMessage:
      'The Maayat’aan edition is in development with language partners. This preview remains in English.',
    footerLine: 'A small press for stories that stay with us.',
    footerColophon: 'Stories with roots. Pages made to be passed along.',
    footerLink: 'Back to the beginning',
    bagTitle: 'Your book bag',
    emptyBag: 'Your bag is waiting for a story.',
    remove: 'Remove',
    quantity: 'Qty',
    checkout: 'Checkout is not open yet',
    checkoutNote: 'These books are in development. We’ll share ordering details when they are ready.',
    close: 'Close book bag',
    chooseLanguage: 'Choose a language',
  },
  es: {
    announcement: 'Historias con raíces. Páginas para compartir.',
    navStories: 'Los cuentos',
    navCulture: 'Nuestra mirada',
    navGuide: 'Conoce a Colibrí',
    bag: 'Mi bolsa',
    heroEyebrow: 'Una editorial independiente de cuentos',
    heroTitle: <>Los cuentos<br /> <em>alzan vuelo.</em></>,
    heroIntro:
      'Una pequeña colección de cuentos ilustrados inspirados en la cultura, mitología, naturaleza y tradiciones mayas.',
    heroAction: 'Conoce la colección',
    heroSecondary: 'Cómo contamos',
    heroFoot: 'Tres cuentos · Un mundo vivo',
    heroArtTitle: 'La primera luz del bosque',
    heroArtNote: 'Aquí irá una pintura encargada de un colibrí.',
    heroArtLabel: 'Pintura principal',
    collectionEyebrow: 'La primera colección',
    collectionTitle: <>Tres cuentos<br /><em>para llevar contigo.</em></>,
    collectionIntro:
      'Para niñas, niños y las personas adultas que leen a su lado. Cada libro es una invitación a un mundo de raíces profundas y maravillas por descubrir.',
    artworkLabel: 'Ilustración de cubierta',
    artInProgress: 'Ilustración encargada en proceso',
    reserve: 'Añadir a la bolsa',
    added: 'Añadido a la bolsa',
    cultureEyebrow: 'Un legado vivo',
    cultureTitle: <>Los cuentos no<br /><em>son cosa del pasado.</em></>,
    cultureText:
      'Los pueblos, las lenguas y las tradiciones mayas son vivos y diversos. Nos acercamos a cada cuento con cuidado, respetando sus orígenes e invitando a las infancias a maravillarse con su narración.',
    cultureNote:
      'Nuestros libros son una invitación a aprender, no reemplazan las voces ni los saberes de las comunidades mayas.',
    cultureArtTitle: 'Territorio, luz y tradiciones vivas',
    cultureArtNote: 'Un espacio para una pintura de paisaje encargada.',
    landscapeLabel: 'Pintura de paisaje',
    guideEyebrow: 'Tu pequeña compañía de cuentos',
    guideTitle: <>Una amiga curiosa<br /><em>llamada Colibrí.</em></>,
    guideText:
      'Pequeña, veloz y siempre observando, Colibrí acompañará a las infancias por la colección: se detendrá en los detalles, hará preguntas y dejará espacio para nuevos descubrimientos.',
    guideArtTitle: 'Conoce a Colibrí',
    guideArtNote: 'Aquí irá un personaje colibrí pintado a mano, siempre reconocible.',
    guideArtLabel: 'Pintura del personaje Colibrí',
    languageMessage:
      'La edición en Maayat’aan está en desarrollo con colaboradores de la lengua. Esta vista previa sigue en español.',
    yucatecMessage:
      'La edición en Maayat’aan está en desarrollo con colaboradores de la lengua. Esta vista previa sigue en español.',
    footerLine: 'Una pequeña editorial para cuentos que nos acompañan.',
    footerColophon: 'Historias con raíces. Páginas para compartir.',
    footerLink: 'Volver al inicio',
    bagTitle: 'Tu bolsa de libros',
    emptyBag: 'Tu bolsa espera un cuento.',
    remove: 'Quitar',
    quantity: 'Cant.',
    checkout: 'La compra aún no está disponible',
    checkoutNote: 'Estos libros están en desarrollo. Compartiremos cómo pedirlos cuando estén listos.',
    close: 'Cerrar bolsa',
    chooseLanguage: 'Elige un idioma',
  },
};

function ArtworkPlaceholder({ className = '', title, note, label }) {
  return (
    <div
      className={`artwork-placeholder ${className}`}
      role="img"
      aria-label={`${label}: ${note}`}
    >
      <div className="artwork-placeholder__frame">
        <span className="artwork-placeholder__overline">{label}</span>
        <span className="artwork-placeholder__title">{title}</span>
        <span className="artwork-placeholder__note">{note}</span>
        <span className="artwork-placeholder__status">Artwork placeholder</span>
      </div>
    </div>
  );
}

function LanguageSelector({ language, onChange, label }) {
  const options = [
    { id: 'en', name: 'English', short: 'EN' },
    { id: 'es', name: 'Español', short: 'ES' },
    { id: 'yu', name: 'Maayat’aan', short: 'YU' },
  ];

  return (
    <div className="language-selector" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          aria-pressed={language === option.id}
          className={language === option.id ? 'is-selected' : ''}
          key={option.id}
          onClick={() => onChange(option.id)}
          type="button"
        >
          <span className="language-selector__short">{option.short}</span>
          <span className="language-selector__full">{option.name}</span>
        </button>
      ))}
    </div>
  );
}

function BookCard({ book, t, onAdd, isAdded }) {
  return (
    <article className={`book-card book-card--${book.color}`}>
      <div className="book-card__art">
        <span className="book-card__number">{book.number} / 03</span>
        <ArtworkPlaceholder
          className="artwork-placeholder--cover"
          label={t.artworkLabel}
          note={book.artNote}
          title={book.title}
        />
        <span className="book-card__edition">{t.artInProgress}</span>
      </div>
      <div className="book-card__details">
        <p className="book-card__note">{t.locale === 'es' ? book.noteEs : book.note}</p>
        <h3>{book.title}</h3>
        <p className="book-card__subtitle">{t.locale === 'es' ? book.subtitleEs : book.subtitle}</p>
        <p className="book-card__description">
          {t.locale === 'es' ? book.descriptionEs : book.description}
        </p>
        <button
          className={`text-button ${isAdded ? 'text-button--added' : ''}`}
          onClick={() => onAdd(book.id)}
          type="button"
        >
          {isAdded ? t.added : t.reserve}
          <span aria-hidden="true" className="text-button__arrow">↗</span>
        </button>
      </div>
    </article>
  );
}

function BookBag({ t, booksInBag, onClose, onRemove }) {
  return (
    <div className="bag-backdrop" onClick={onClose}>
      <section
        aria-label={t.bagTitle}
        aria-modal="true"
        className="book-bag"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="book-bag__heading">
          <div>
            <p className="eyebrow">Casa Colibrí</p>
            <h2>{t.bagTitle}</h2>
          </div>
          <button aria-label={t.close} className="close-button" onClick={onClose} type="button">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {booksInBag.length ? (
          <ul className="book-bag__list">
            {booksInBag.map(({ book, quantity }) => (
              <li className="book-bag__item" key={book.id}>
                <div>
                  <p className="book-bag__item-title">{book.title}</p>
                  <p className="book-bag__item-subtitle">
                    {t.locale === 'es' ? book.subtitleEs : book.subtitle} · {t.quantity} {quantity}
                  </p>
                </div>
                <button className="book-bag__remove" onClick={() => onRemove(book.id)} type="button">
                  {t.remove}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="book-bag__empty">{t.emptyBag}</p>
        )}
        <div className="book-bag__notice">
          <strong>{t.checkout}</strong>
          <p>{t.checkoutNote}</p>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState('en');
  const [bag, setBag] = useState({});
  const [bagOpen, setBagOpen] = useState(false);
  const locale = language === 'es' ? 'es' : 'en';
  const t = { ...copy[locale], locale };
  const bagCount = Object.values(bag).reduce((total, quantity) => total + quantity, 0);
  const booksInBag = books
    .filter((book) => bag[book.id])
    .map((book) => ({ book, quantity: bag[book.id] }));

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function addBook(bookId) {
    setBag((current) => ({ ...current, [bookId]: (current[bookId] || 0) + 1 }));
  }

  function removeBook(bookId) {
    setBag((current) => {
      const next = { ...current };
      delete next[bookId];
      return next;
    });
  }

  return (
    <>
      <div className="announcement">{t.announcement}</div>
      <header className="site-header">
        <a aria-label="Casa Colibrí home" className="wordmark" href="#home">
          <span className="wordmark__name">Casa Colibrí</span>
          <span className="wordmark__descriptor">Maya children’s stories</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#stories">{t.navStories}</a>
          <a href="#approach">{t.navCulture}</a>
          <a href="#colibri">{t.navGuide}</a>
        </nav>
        <div className="header-actions">
          <LanguageSelector
            label={t.chooseLanguage}
            language={language}
            onChange={setLanguage}
          />
          <button
            aria-expanded={bagOpen}
            className="bag-button"
            onClick={() => setBagOpen(true)}
            type="button"
          >
            {t.bag} <span className="bag-button__count">{bagCount}</span>
          </button>
        </div>
      </header>

      {language === 'yu' && (
        <div className="language-notice" role="status">
          {t.yucatecMessage}
        </div>
      )}
      {language === 'es' && (
        <div className="language-notice" role="status">{t.languageMessage}</div>
      )}

      <main>
        <section aria-labelledby="hero-title" className="hero section-shell" id="home">
          <div className="hero__copy">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1 id="hero-title">{t.heroTitle}</h1>
            <p className="hero__intro">{t.heroIntro}</p>
            <div className="hero__actions">
              <a className="button button--dark" href="#stories">{t.heroAction}</a>
              <a className="button button--quiet" href="#approach">{t.heroSecondary}</a>
            </div>
            <p className="hero__foot">{t.heroFoot}</p>
          </div>
          <div className="hero__art-wrap">
            <ArtworkPlaceholder
              className="artwork-placeholder--hero"
              label={t.heroArtLabel}
              note={t.heroArtNote}
              title={t.heroArtTitle}
            />
            <span className="hero__art-index">A story begins here / 01</span>
          </div>
          <div className="hero__side-note">Rooted in place · made for wonder</div>
        </section>

        <section aria-labelledby="collection-title" className="collection section-shell" id="stories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.collectionEyebrow}</p>
              <h2 id="collection-title">{t.collectionTitle}</h2>
            </div>
            <p className="section-heading__intro">{t.collectionIntro}</p>
          </div>
          <div className="book-grid">
            {books.map((book) => (
              <BookCard
                book={book}
                isAdded={Boolean(bag[book.id])}
                key={book.id}
                onAdd={addBook}
                t={t}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="approach-title" className="approach" id="approach">
          <div className="approach__inner section-shell">
            <div className="approach__copy">
              <p className="eyebrow eyebrow--light">{t.cultureEyebrow}</p>
              <h2 id="approach-title">{t.cultureTitle}</h2>
              <p className="approach__text">{t.cultureText}</p>
              <p className="approach__note">{t.cultureNote}</p>
            </div>
            <div className="approach__art">
              <ArtworkPlaceholder
                className="artwork-placeholder--landscape"
                label={t.landscapeLabel}
                note={t.cultureArtNote}
                title={t.cultureArtTitle}
              />
              <p className="approach__caption">Listening first · telling with care</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="colibri-title" className="guide section-shell" id="colibri">
          <div className="guide__art-wrap">
            <ArtworkPlaceholder
              className="artwork-placeholder--guide"
              label={t.guideArtLabel}
              note={t.guideArtNote}
              title={t.guideArtTitle}
            />
            <span className="guide__art-caption">A companion for the journey</span>
          </div>
          <div className="guide__copy">
            <p className="eyebrow">{t.guideEyebrow}</p>
            <h2 id="colibri-title">{t.guideTitle}</h2>
            <p>{t.guideText}</p>
            <a className="text-button" href="#stories">
              {t.navStories}<span aria-hidden="true" className="text-button__arrow">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="Casa Colibrí home" className="wordmark wordmark--footer" href="#home">
          <span className="wordmark__name">Casa Colibrí</span>
          <span className="wordmark__descriptor">{t.footerLine}</span>
        </a>
        <span className="site-footer__colophon">{t.footerColophon}</span>
        <a className="site-footer__top" href="#home">{t.footerLink} <span aria-hidden="true">↑</span></a>
      </footer>

      {bagOpen && (
        <BookBag
          booksInBag={booksInBag}
          onClose={() => setBagOpen(false)}
          onRemove={removeBook}
          t={t}
        />
      )}
    </>
  );
}
