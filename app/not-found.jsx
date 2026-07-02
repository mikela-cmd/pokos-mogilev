export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="card">
          <h1 className="section__title" style={{ margin: "0 0 8px" }}>
            Страница не найдена
          </h1>
          <p className="section__subtitle" style={{ margin: "0 0 14px" }}>
            Проверьте адрес или вернитесь на главную.
          </p>
          <a className="btn btn--primary" href="/">
            На главную
          </a>
        </div>
      </div>
    </main>
  );
}

