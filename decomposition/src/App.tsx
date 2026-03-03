import "./App.css";

import Header from "./components/Header";
import Search from "./components/Search";
import NewsList from "./components/NewsList";
import Sidebar from "./components/Sidebar";
import type { NewsItemProps } from "./components/NewsItem";

function App() {
  const news: NewsItemProps[] = [
    { title: "Первая новость", href: "#" },
    { title: "Вторая новость", href: "#" },
    { title: "Третья новость", href: "#" },
  ];

  return (
    <div className="app-container">
      <Header />
      <Search />
      <main className="main-content">
        <NewsList items={news} />
        <Sidebar />
      </main>
    </div>
  );
}

export default App;
