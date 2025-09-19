import { useEffect, useState } from "react";
import axios from "axios";
import PhoneTable from "./components/PhoneTable";
import "./App.css";

export interface Phone {
  name: string;
  price: string;
  ramStorage: string;
  condition: string;
  discount: string;
  rating: string;
  reviews?: string;
  emi?: string;
  image?: string;
}

function App() {
  const [phones, setPhones] = useState<Phone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get<Phone[]>("http://localhost:5000/phones")
      .then((res) => {
        setPhones(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("❌ Failed to fetch data from backend");
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <h1>📱 Best Selling Refurbished Phones</h1>

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && <PhoneTable phones={phones} />}

      <a href="http://localhost:5000/phones.xlsx" download>
        <button className="download-btn">⬇️ Download Excel</button>
      </a>
    </div>
  );
}

export default App;
