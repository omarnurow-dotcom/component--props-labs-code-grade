import React, { useState } from "react";
import { groceryItems } from "./data/grocery";
import Header from "./components/Header";
import ShoppingList from "./components/ShoppingList";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`App ${darkMode ? "dark" : "light"}`}>
      <Header onDarkModeClick={handleToggleDarkMode} darkMode={darkMode} />
      <ShoppingList items={groceryItems} />
    </div>
  );
}

export default App;

