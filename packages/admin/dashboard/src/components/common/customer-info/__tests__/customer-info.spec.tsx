// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock("@medusajs/ui", () => ({
  Avatar: () => null,
  Copy: () => null,
  Text: ({ children, className }: any) => (
    <p className={className}>{children}</p>
  ),
}))

import { CustomerInfo } from "../customer-info"

describe("CustomerInfo.Contact e-mail", () => {
  afterEach(cleanup)

  it("can wrap after the @ and only breaks a word that cannot fit", () => {
    const email = "s2-t24-zarinpal@example.test"
    const { container } = render(
      <CustomerInfo.Contact data={{ email } as any} />
    )

    const text = container.querySelector("wbr")?.parentElement

    expect(text?.textContent).toBe(email)
    expect(text?.querySelector("wbr")?.previousSibling?.textContent).toMatch(
      /@$/
    )
    expect(text?.className).not.toContain("break-all")
    expect(text?.className).toContain("[overflow-wrap:anywhere]")
  })

  it("keeps every part of an unusual address", () => {
    const email = '"a@b"@example.test'
    const { container } = render(
      <CustomerInfo.Contact data={{ email } as any} />
    )
    expect(container.querySelector("wbr")?.parentElement?.textContent).toBe(
      email
    )
  })

  // In a right-to-left page the plus sign would move to the end.
  it("shows the phone number left to right", () => {
    const phone = "+989123456789"
    const { container } = render(
      <CustomerInfo.Contact
        data={{ email: "a@b.test", shipping_address: { phone } } as any}
      />
    )
    const text = container.querySelector('bdi[dir="ltr"]')
    expect(text?.textContent).toBe(phone)
  })
})
