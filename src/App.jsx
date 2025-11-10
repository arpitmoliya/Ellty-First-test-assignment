import PageSelector from "./components/PageSelector/PageSelector";

function App() {
  const pages = [
    { id: 1, name: "Page 1" },
    { id: 2, name: "Page 2" },
    { id: 3, name: "Page 3" },
    { id: 4, name: "Page 4" },
  ];

  return (
    <div className="app-root">
      <div className="frame">
        <PageSelector title="All pages" pages={pages} />
      </div>
    </div>
  );
}

export default App;
