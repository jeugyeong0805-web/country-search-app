import { useState } from "react";
import { searchCountriesByName } from "./api/countryApi";
import SearchBar from "./components/SearchBar";
import CountryList from "./components/CountryList";
import CountryDetail from "./components/CountryDetail";

function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (keyword) => {
    if (!keyword.trim()) {
      setError("검색할 나라 이름을 입력하세요.");
      return;
    }

    setLoading(true);
    setError("");
    setCountries([]);
    setSelectedCountry(null);

    try {
      const data = await searchCountriesByName(keyword);

      if (data.length === 0) {
        setError("검색 결과가 없습니다. 영어 이름으로 다시 검색해보세요.");
        return;
      }

      setCountries(data);
      setSelectedCountry(data[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>나라 정보 검색기</h1>
        <p>나라 이름을 검색하면 국기, 수도, 인구, 언어 정보를 확인할 수 있습니다.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="message">나라 정보를 불러오는 중입니다...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && countries.length > 0 && (
        <div className="content">
          <CountryList
            countries={countries}
            selectedCountry={selectedCountry}
            onSelect={setSelectedCountry}
          />

          <CountryDetail country={selectedCountry} />
        </div>
      )}
    </div>
  );
}

export default App;