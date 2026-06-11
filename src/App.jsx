import CoreConceptsCard from "./components/CoreConceptsCard";
import Header from "./components/Header";
import {coreConcepts} from "./data/core-concepts"

function App() {
  return (
    <div>
      <Header/>
      <main>
        <h2>Time to get started!</h2>
        <CoreConceptsCard concepts={coreConcepts}/>
      </main>
    </div>
  );
}

export default App;
