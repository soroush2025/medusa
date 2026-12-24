import { describe, expect, it } from "vitest"

import fa from "../fa.json"

describe("fa payment status", () => {
  it("says an authorized payment is still waiting for the money", () => {
    expect(fa.orders.payment.status.authorized).toBe("در انتظار دریافت وجه")
    expect(fa.orders.payment.status.partiallyAuthorized).toBe(
      "در انتظار دریافت بخشی از وجه"
    )
  })
})
