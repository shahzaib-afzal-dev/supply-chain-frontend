// utils/locationData.ts
import { Country, State, City } from 'country-state-city'

export const getCountries = () => {
  return Country.getAllCountries().map(country => ({
    id: country.isoCode,
    name: country.name
  }))
}

export const getStates = (countryCode: string) => {
  if (!countryCode) return []
  return State.getStatesOfCountry(countryCode).map(state => ({
    id: state.isoCode,
    name: state.name
  }))
}

export const getCities = (countryCode: string, stateCode: string) => {
  if (!countryCode || !stateCode) return []
  return City.getCitiesOfState(countryCode, stateCode).map(city => ({
    id: city.name,
    name: city.name
  }))
}
