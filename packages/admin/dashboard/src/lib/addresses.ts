import { HttpTypes } from "@medusajs/types"

import { getCountryByIso2 } from "./data/countries"
import { getProvinceByIso2, isProvinceInCountry } from "./data/country-states"

export const isSameAddress = (
  a?: HttpTypes.AdminOrderAddress | null,
  b?: HttpTypes.AdminOrderAddress | null
) => {
  if (!a || !b) {
    return false
  }

  return (
    a.first_name === b.first_name &&
    a.last_name === b.last_name &&
    a.address_1 === b.address_1 &&
    a.address_2 === b.address_2 &&
    a.city === b.city &&
    a.postal_code === b.postal_code &&
    a.province === b.province &&
    a.country_code === b.country_code
  )
}

export const getFormattedAddress = ({
  address,
}: {
  address?: HttpTypes.AdminOrderAddress | null
}) => {
  if (!address) {
    return []
  }

  const {
    first_name,
    last_name,
    company,
    address_1,
    address_2,
    city,
    postal_code,
    province,
    country,
    country_code,
  } = address

  const name = [first_name, last_name].filter(Boolean).join(" ")

  const formattedAddress: string[] = []

  if (name) {
    formattedAddress.push(name)
  }

  if (company) {
    formattedAddress.push(company)
  }

  if (address_1) {
    formattedAddress.push(address_1)
  }

  if (address_2) {
    formattedAddress.push(address_2)
  }

  // The address stores a province code; free text is shown as typed
  const provinceName = isProvinceInCountry(country_code, province)
    ? getProvinceByIso2(province)
    : province

  const cityProvincePostal = [city, provinceName, postal_code]
    .filter(Boolean)
    .join(" ")

  if (cityProvincePostal) {
    formattedAddress.push(cityProvincePostal)
  }

  // Our own list first: it follows the language of the dashboard
  const countryName =
    getCountryByIso2(country_code || country?.iso_2 || null)?.display_name ||
    country?.display_name ||
    country_code?.toUpperCase()

  if (countryName) {
    formattedAddress.push(countryName)
  }

  return formattedAddress
}

export const getFormattedCountry = (countryCode: string | null | undefined) => {
  if (!countryCode) {
    return ""
  }

  return getCountryByIso2(countryCode)?.display_name || countryCode
}
