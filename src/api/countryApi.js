const BASE_URL = "https://restcountries.com/v3.1";

export async function searchCountriesByName(countryName) {
  const response = await fetch(
    `${BASE_URL}/name/${encodeURIComponent(countryName)}`
  );

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error("나라 정보를 불러오지 못했습니다.");
  }

  return await response.json();
}