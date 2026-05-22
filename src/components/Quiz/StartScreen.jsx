const logoSrc = `${import.meta.env.BASE_URL}images/logo-lab-pools.svg`;

export default function StartScreen({ onStart }) {
  return (
    <main className="start-screen">
      <div className="start-screen__photo" aria-hidden="true" />
      <div className="site-topbar">
        <div className="brand-mark" aria-label="Лаборатория бассейнов">
          <img src={logoSrc} alt="Лаборатория бассейнов" />
        </div>
        <a className="top-phone top-phone--whatsapp" href="https://wa.me/78003508770" target="_blank" rel="noreferrer">
          <small>Номер для связи</small>
          <strong>8(800)350-87-70</strong>
        </a>
      </div>
      <section className="start-screen__content" aria-labelledby="start-title">
        <p className="eyebrow">Быстровозводимые общественные бассейны</p>
        <h1 id="start-title">Персональный расчет и подбор общественного бассейна за 60 секунд.</h1>
        <p className="start-screen__lead">
          Ответьте на несколько вопросов — мы подготовим персональный расчет стоимости, комплектацию оборудования и коммерческое предложение по строительству под ключ.
        </p>
        <div className="start-screen__actions">
          <button className="button button--primary" type="button" onClick={onStart}>
            Начать расчет стоимости
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="start-benefits" aria-label="Преимущества расчета">
          <div>
            <span className="benefit-icon benefit-icon--time" aria-hidden="true" />
            <p>Подбор за 60 секунд</p>
          </div>
          <div>
            <span className="benefit-icon benefit-icon--budget" aria-hidden="true" />
            <p>Расчет под ваш бюджет</p>
          </div>
          <div>
            <span className="benefit-icon benefit-icon--catalog" aria-hidden="true" />
            <p>Бассейн «под ключ» за 6 недель</p>
          </div>
        </div>
        <div className="start-screen__info">
          <p>
            Индивидуальную консультацию по будущему расчету можно получить по телефону{' '}
            <a href="tel:88003508770">8 800 350 8770</a> у менеджера.
          </p>
          <p>
            Весь материал по общественным бассейнам на нашем сайте:{' '}
            <a href="https://лабораториябассейнов.рф" target="_blank" rel="noreferrer">
              лабораториябассейнов.рф
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
