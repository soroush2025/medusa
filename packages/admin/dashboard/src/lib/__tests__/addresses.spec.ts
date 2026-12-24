import { describe, expect, it } from "vitest"

import { getFormattedAddress } from "../addresses"

const format = (province: string, country_code: string) =>
  getFormattedAddress({
    address: { city: "Shiraz", province, country_code } as any,
  })[0]

describe("getFormattedAddress: province", () => {
  it("shows the province name for a stored ISO 3166-2 code", () => {
    expect(format("ir-07", "ir")).toBe("Shiraz Fars")
  })

  it("keeps free text and codes it does not know", () => {
    expect(format("Fars", "ir")).toBe("Shiraz Fars")
    expect(format("ir-99", "ir")).toBe("Shiraz ir-99")
  })

  it("does not take a code from another country's list", () => {
    expect(format("ir-07", "de")).toBe("Shiraz ir-07")
  })
})
