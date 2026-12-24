import i18n from "i18next"
import { afterEach, beforeAll, describe, expect, it } from "vitest"

import { getFormattedAddress, getFormattedCountry } from "../../addresses"
import { countries, getCountryByIso2 } from "../countries"
import {
  getCountryProvinceObjectByIso2,
  getProvinceByIso2,
} from "../country-states"

const address = {
  city: "شیراز",
  province: "ir-07",
  country_code: "ir",
  // The backend sends its own English name along
  country: { iso_2: "ir", display_name: "Iran, Islamic Republic of" },
} as any

describe("place names in a Persian dashboard", () => {
  beforeAll(async () => {
    await i18n.init({ lng: "en", resources: {} })
  })
  afterEach(async () => {
    await i18n.changeLanguage("en")
  })

  it("reads provinces and countries in Persian", async () => {
    await i18n.changeLanguage("fa")

    expect(getProvinceByIso2("ir-07")).toBe("فارس")
    expect(getCountryByIso2("ir")?.display_name).toBe("ایران")
    expect(getFormattedCountry("de")).toBe("آلمان")
    expect(getFormattedAddress({ address })).toEqual(["شیراز فارس", "ایران"])
  })

  it("has a Persian name for every province of Iran", async () => {
    await i18n.changeLanguage("fa")
    const codes = Object.keys(getCountryProvinceObjectByIso2("ir")!.options)
    const names = codes.map((code) => getProvinceByIso2(code)!)

    expect(names.filter((name) => /[a-z]/i.test(name))).toEqual([])
    expect(new Set(names).size).toBe(31)
  })

  // A province select can store the name, so the options must not change.
  it("does not change the values that forms store", async () => {
    await i18n.changeLanguage("fa")
    expect(getCountryProvinceObjectByIso2("ir")?.options["IR-07"]).toBe("Fars")
  })

  it("leaves other languages and the shared list as they were", async () => {
    await i18n.changeLanguage("fa")
    getCountryByIso2("ir")
    await i18n.changeLanguage("en")

    expect(getProvinceByIso2("ir-07")).toBe("Fars")
    expect(getCountryByIso2("ir")).toBe(countries.find((c) => c.iso_2 === "ir"))
    expect(getFormattedAddress({ address })).toEqual([
      "شیراز Fars",
      "Iran, Islamic Republic of",
    ])
  })

  it("keeps what it does not know", async () => {
    await i18n.changeLanguage("fa")
    expect(getProvinceByIso2("ir-99")).toBeNull()
    expect(getCountryByIso2("zz")).toBeUndefined()
    expect(getProvinceByIso2("us-ca")).toBe("California")
  })
})
