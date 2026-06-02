import CountryCard from "./CountryCard";

function CountryList({ countries, selectedCountry, onSelect }) {
  return (
    <div className="country-list">
      <h2>검색 결과</h2>

      {countries.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
          isSelected={selectedCountry?.cca3 === country.cca3}
          onClick={() => onSelect(country)}
        />
      ))}
    </div>
  );
}

export default CountryList;