import "./App.css";
import UseDebounceSearchDemo from './components/UseDebounceSearch';
import PaginationDemo from "./components/UsePagination"
function App() {
  

  return (
    <>
      <h1>Custom Hooks Practice</h1>
      
      <PaginationDemo />
      <hr />
      <UseDebounceSearchDemo/>  
    </>
  );
}

export default App;