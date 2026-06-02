function CountryCard({ country, isSelected, onClick }) {
  return (
    <div
      className={`country-card ${isSelected ? "selected" : ""}`}
      onClick={onClick}
    >
      <img src={country.flags?.png} alt={country.flags?.alt || "국기"} />

      <div>
        <h3>{country.name?.common}</h3>
        <p>{country.region}</p>
      </div>
    </div>
  );
}

export default CountryCard;