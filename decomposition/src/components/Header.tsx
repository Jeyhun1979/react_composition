/** Header содержит логотип и навигацию */
export default function Header() {
  return (
    <header className="app-header">
      <h1 className="logo">Brand</h1>
      <nav className="main-nav">
        <a href="#">Главная</a>
        <a href="#">Новости</a>
        <a href="#">Контакты</a>
      </nav>
    </header>
  );
}
