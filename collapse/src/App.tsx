import './App.css'
import Collapse from './components/Collapse'

function App() {
  return (
    <main className="page">
      <section className="page__section">
        <h1 className="page__title">Collapse</h1>
        <p className="page__subtitle">
          Аналог компонента Bootstrap Collapse с управлением через props.
        </p>
        <Collapse>
          <p>
            Это содержимое блока, которое разворачивается и сворачивается по нажатию на
            кнопку. Здесь может быть любой JSX: параграфы, списки, ссылки или даже
            другие компоненты.
          </p>
        </Collapse>
        <div className="page__section page__section--secondary">
          <h2 className="page__subtitle">Пример с кастомными подписями</h2>
          <Collapse collapsedLabel="Показать детали" expandedLabel="Скрыть детали">
            <ul className="page__list">
              <li>Поддержка пользовательских подписей кнопок через props.</li>
              <li>Состояние управляется внутри компонента.</li>
              <li>Анимация реализована только на CSS с помощью transition.</li>
            </ul>
          </Collapse>
        </div>
      </section>
    </main>
  )
}

export default App
