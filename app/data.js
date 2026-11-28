// United States national statistics.
// Sources: U.S. Census Bureau (population, income, poverty, education),
// Bureau of Economic Analysis (GDP), Bureau of Labor Statistics (unemployment),
// CDC / National Center for Health Statistics (life expectancy, health).
// Figures are the published values for the year shown with each table.

export const nation = {
  name: 'United States',
  population: { value: 340110988, year: 2024, source: 'U.S. Census Bureau, July 1, 2024 estimate' },
  gdp: { value: 29.72, unit: 'trillion dollars', year: 2024, source: 'Bureau of Economic Analysis' },
  gdpPerCapita: { value: 87385, year: 2024, source: 'Bureau of Economic Analysis / Census Bureau' },
  medianHouseholdIncome: { value: 80610, year: 2023, source: 'U.S. Census Bureau' },
  unemployment: { value: 4.0, year: 2024, source: 'Bureau of Labor Statistics, annual average' },
  lifeExpectancy: { value: 78.4, year: 2023, source: 'CDC, National Center for Health Statistics' },
  povertyRate: { value: 11.1, year: 2023, source: 'U.S. Census Bureau' },
  landAreaSqMi: 3796742,
};

// Population by census / estimate year (millions).
export const populationHistory = [
  { year: 1950, pop: 151.3 },
  { year: 1960, pop: 179.3 },
  { year: 1970, pop: 203.3 },
  { year: 1980, pop: 226.5 },
  { year: 1990, pop: 249.6 },
  { year: 2000, pop: 282.2 },
  { year: 2010, pop: 309.3 },
  { year: 2020, pop: 331.4 },
  { year: 2024, pop: 340.1 },
];

// Nominal GDP by year (trillion dollars).
export const gdpHistory = [
  { year: 1970, gdp: 1.07 },
  { year: 1980, gdp: 2.86 },
  { year: 1990, gdp: 6.0 },
  { year: 2000, gdp: 10.25 },
  { year: 2010, gdp: 15.05 },
  { year: 2020, gdp: 21.32 },
  { year: 2024, gdp: 29.72 },
];

// Unemployment rate, annual average (%).
export const unemploymentHistory = [
  { year: 2000, rate: 4.0 },
  { year: 2005, rate: 5.1 },
  { year: 2010, rate: 9.6 },
  { year: 2015, rate: 5.3 },
  { year: 2020, rate: 8.1 },
  { year: 2024, rate: 4.0 },
];

// Median household income, nominal dollars.
export const incomeHistory = [
  { year: 2000, income: 41990 },
  { year: 2010, income: 49276 },
  { year: 2020, income: 67521 },
  { year: 2023, income: 80610 },
];

// Life expectancy at birth (years).
export const lifeExpectancyHistory = [
  { year: 1970, years: 70.8 },
  { year: 1990, years: 75.4 },
  { year: 2000, years: 76.8 },
  { year: 2010, years: 78.7 },
  { year: 2019, years: 78.8 },
  { year: 2023, years: 78.4 },
];

// Age structure, share of population (%), Census Bureau 2024.
export const ageStructure = [
  { group: 'Under 18', share: 21.8 },
  { group: '18 to 24', share: 9.4 },
  { group: '25 to 44', share: 26.5 },
  { group: '45 to 64', share: 25.0 },
  { group: '65 and over', share: 17.3 },
];

// GDP by sector, share of GDP (%), Bureau of Economic Analysis 2024.
export const gdpBySector = [
  { sector: 'Real estate and finance', share: 21 },
  { sector: 'Professional and business services', share: 13 },
  { sector: 'Government', share: 12 },
  { sector: 'Retail and wholesale trade', share: 11 },
  { sector: 'Manufacturing', share: 10 },
  { sector: 'Health care and social assistance', share: 8 },
  { sector: 'Information', share: 6 },
  { sector: 'Agriculture, mining and utilities', share: 5 },
  { sector: 'Construction', share: 4 },
  { sector: 'Arts, leisure and other services', share: 10 },
];

// Education, adults 25 and over (%), Census Bureau 2023.
export const education = [
  { level: 'High school diploma or more', share: 89.5 },
  { level: "Bachelor's degree or more", share: 37.7 },
  { level: "Master's, professional or doctoral degree", share: 14.3 },
];

// Ten largest states. Population: Census Bureau July 1, 2024 estimate.
// GDP: Bureau of Economic Analysis 2024. Median household income: Census Bureau 2023.
// Unemployment: Bureau of Labor Statistics 2024 annual average.
export const states = [
  { slug: 'california', name: 'California', abbr: 'CA', pop: 39431000, gdp: 4.10, income: 95500, unemployment: 5.4, capital: 'Sacramento', largestCity: 'Los Angeles' },
  { slug: 'texas', name: 'Texas', abbr: 'TX', pop: 31290000, gdp: 2.70, income: 76300, unemployment: 4.1, capital: 'Austin', largestCity: 'Houston' },
  { slug: 'florida', name: 'Florida', abbr: 'FL', pop: 23370000, gdp: 1.58, income: 73300, unemployment: 3.2, capital: 'Tallahassee', largestCity: 'Jacksonville' },
  { slug: 'new-york', name: 'New York', abbr: 'NY', pop: 19870000, gdp: 2.23, income: 82100, unemployment: 4.3, capital: 'Albany', largestCity: 'New York City' },
  { slug: 'pennsylvania', name: 'Pennsylvania', abbr: 'PA', pop: 13080000, gdp: 0.99, income: 76100, unemployment: 3.4, capital: 'Harrisburg', largestCity: 'Philadelphia' },
  { slug: 'illinois', name: 'Illinois', abbr: 'IL', pop: 12710000, gdp: 1.13, income: 84000, unemployment: 4.8, capital: 'Springfield', largestCity: 'Chicago' },
  { slug: 'ohio', name: 'Ohio', abbr: 'OH', pop: 11880000, gdp: 0.87, income: 71300, unemployment: 4.3, capital: 'Columbus', largestCity: 'Columbus' },
  { slug: 'georgia', name: 'Georgia', abbr: 'GA', pop: 11180000, gdp: 0.86, income: 74700, unemployment: 3.6, capital: 'Atlanta', largestCity: 'Atlanta' },
  { slug: 'north-carolina', name: 'North Carolina', abbr: 'NC', pop: 11050000, gdp: 0.84, income: 72800, unemployment: 3.6, capital: 'Raleigh', largestCity: 'Charlotte' },
  { slug: 'michigan', name: 'Michigan', abbr: 'MI', pop: 10080000, gdp: 0.69, income: 71100, unemployment: 5.0, capital: 'Lansing', largestCity: 'Detroit' },
];

export const health = {
  lifeExpectancy: 78.4,
  infantMortality: 5.6,
  adultObesity: 42,
  uninsured: 8.0,
  physiciansPer100k: 280,
};

export function fmtPop(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + ' billion';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' million';
  return n.toLocaleString('en-US');
}

export function fmtMoney(n) {
  return '$' + n.toLocaleString('en-US');
}
