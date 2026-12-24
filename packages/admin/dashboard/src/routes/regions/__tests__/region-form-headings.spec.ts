import fs from "fs"
import path from "path"
import { describe, expect, it } from "vitest"

const FORMS = [
  "region-create/components/create-region-form/create-region-form.tsx",
  "region-edit/components/edit-region-form/edit-region-form.tsx",
]

describe("region forms", () => {
  it.each(FORMS)("%s translates the providers heading", (form) => {
    const source = fs.readFileSync(path.join(__dirname, "..", form), "utf-8")

    expect(source).toMatch(/t\("fields\.providers"\)/)
    expect(source).not.toMatch(/^\s*Providers\s*$/m)
  })
})
