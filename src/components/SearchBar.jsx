import { useState } from "react";

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  // 화면에는 한국어로 보이고, 실제 API 검색은 영어로 요청함
  const exampleCountries = [
    { label: "한국", value: "korea" },
    { label: "일본", value: "japan" },
    { label: "중국", value: "china" },
    { label: "미국", value: "united states" },
    { label: "영국", value: "united kingdom" },
    { label: "프랑스", value: "france" },
    { label: "독일", value: "germany" },
    { label: "캐나다", value: "canada" },
    { label: "호주", value: "australia" },
    { label: "브라질", value: "brazil" },
    { label: "이탈리아", value: "italy" },
    { label: "스페인", value: "spain" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  const handleExampleClick = (countryName) => {
    setKeyword(countryName);
    onSearch(countryName);
  };

  return (
    <div className="search-area">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="예: korea, japan, france"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button type="submit">검색</button>
      </form>

      <div className="example-buttons">
        {exampleCountries.map((country) => (
          <button
            key={country.value}
            type="button"
            onClick={() => handleExampleClick(country.value)}
          >
            {country.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;