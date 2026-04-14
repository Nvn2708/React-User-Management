import { Card } from "./components/card";
import PrimaryNavigation from "./components/PrimaryNavigation";
import Table from "./components/Table";

function App() {
  return (
    <div>
      <PrimaryNavigation />
      <Card>
        <h5>Checking children content</h5>
      </Card>
      <Table />
    </div>
  );
}

export default App;
