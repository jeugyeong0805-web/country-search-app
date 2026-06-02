function CountryDetail({ country }) {
  if (!country) {
    return (
      <div className="country-detail">
        <p>나라를 선택하면 상세 정보가 표시됩니다.</p>
      </div>
    );
  }

  const capital = country.capital?.join(", ") || "정보 없음";
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "정보 없음";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((currency) => `${currency.name} (${currency.symbol || "기호 없음"})`)
        .join(", ")
    : "정보 없음";

  const population = country.population
    ? country.population.toLocaleString()
    : "정보 없음";

  const area = country.area ? `${country.area.toLocaleString()} km²` : "정보 없음";

  return (
    <div className="country-detail">
      <img
        className="detail-flag"
        src={country.flags?.png}
        alt={country.flags?.alt || "국기"}
      />

      <h2>{country.name?.common}</h2>
      <p className="official-name">{country.name?.official}</p>

      <div className="info-box">
        <p>
          <strong>수도:</strong> {capital}
        </p>
        <p>
          <strong>대륙:</strong> {country.region}
        </p>
        <p>
          <strong>세부 지역:</strong> {country.subregion || "정보 없음"}
        </p>
        <p>
          <strong>인구:</strong> {population}명
        </p>
        <p>
          <strong>면적:</strong> {area}
        </p>
        <p>
          <strong>언어:</strong> {languages}
        </p>
        <p>
          <strong>통화:</strong> {currencies}
        </p>
        <p>
          <strong>시간대:</strong> {country.timezones?.join(", ")}
        </p>
      </div>

      {country.maps?.googleMaps && (
        <a
          className="map-link"
          href={country.maps.googleMaps}
          target="_blank"
          rel="noreferrer"
        >
          구글 지도에서 보기
        </a>
      )}
    </div>
  );
}

export default CountryDetail;