import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import BottomNav from "./components/BottomNav";

function App() {
  return (
    <div className="app">
      <div className="phone-frame">
        <Header />
        <Main />
        <BottomNav />
      </div>
    </div>
  );
}

export default App;
