import { test, expect } from "@playwright/test"

test.describe("Booking Flow", () => {
  test("should complete full booking process", async ({ page }) => {
    // Navigate to the booking page
    await page.goto("/book")

    // Verify page loaded
    await expect(page.getByRole("heading", { name: "Book Your Service" })).toBeVisible()

    // Step 1: Select service
    await expect(page.getByText("Choose Your Service")).toBeVisible()
    await page.getByText("Move-Ready Service").click()
    await page.getByRole("button", { name: "Next" }).click()

    // Step 2: Property details
    await expect(page.getByText("Property Details")).toBeVisible()
    await page.getByLabel("Address *").fill("123 Main St, Seattle, WA 98101")
    await page.getByLabel("Bedrooms").fill("3")
    await page.getByLabel("Bathrooms").fill("2")
    await page.getByLabel("Square Footage").fill("1500")
    await page.getByRole("button", { name: "Next" }).click()

    // Step 3: Schedule
    await expect(page.getByText("Schedule Your Service")).toBeVisible()

    // Set date to tomorrow
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const dateString = tomorrow.toISOString().split("T")[0]
    await page.getByLabel("Preferred Date *").fill(dateString)

    // Select time window
    await page.getByText("9 AM - 11 AM").click()
    await page.getByRole("button", { name: "Next" }).click()

    // Step 4: Contact information
    await expect(page.getByText("Contact Information")).toBeVisible()
    await page.getByLabel("Full Name *").fill("John Doe")
    await page.getByLabel("Phone Number *").fill("2065551234")
    await page.getByLabel("Email Address *").fill("john@example.com")
    await page.getByRole("button", { name: "Next" }).click()

    // Step 5: Review
    await expect(page.getByText("Review Your Booking")).toBeVisible()
    await expect(page.getByText("Move ready")).toBeVisible()
    await expect(page.getByText("123 Main St, Seattle, WA 98101")).toBeVisible()
    await expect(page.getByText("John Doe")).toBeVisible()

    // Submit booking
    await page.getByRole("button", { name: "Submit Booking" }).click()

    // Wait for success message
    await expect(page.getByText("Booking Request Received!")).toBeVisible({ timeout: 10000 })
    await expect(page.getByText("Thank you for choosing WELLSTEAD")).toBeVisible()
  })

  test("should validate required fields", async ({ page }) => {
    await page.goto("/book")

    // Try to proceed without selecting a service
    await page.getByRole("button", { name: "Next" }).click()

    // Should still be on step 1 (validation failed)
    await expect(page.getByText("Choose Your Service")).toBeVisible()

    // Select a service
    await page.getByText("Deep Cleaning").click()
    await page.getByRole("button", { name: "Next" }).click()

    // Now on step 2 - try to proceed without address
    await expect(page.getByText("Property Details")).toBeVisible()
    await page.getByRole("button", { name: "Next" }).click()

    // Should show error for missing address
    await expect(page.getByText(/Please enter a valid address/i)).toBeVisible()
  })

  test("should navigate back through steps", async ({ page }) => {
    await page.goto("/book")

    // Complete step 1
    await page.getByText("Deep Cleaning").click()
    await page.getByRole("button", { name: "Next" }).click()

    // Complete step 2
    await page.getByLabel("Address *").fill("456 Oak Ave, Seattle, WA 98102")
    await page.getByRole("button", { name: "Next" }).click()

    // On step 3 now - go back
    await expect(page.getByText("Schedule Your Service")).toBeVisible()
    await page.getByRole("button", { name: "Back" }).click()

    // Should be back on step 2 with preserved data
    await expect(page.getByText("Property Details")).toBeVisible()
    await expect(page.getByLabel("Address *")).toHaveValue("456 Oak Ave, Seattle, WA 98102")
  })
})

test.describe("Navigation", () => {
  test("should navigate to all main pages", async ({ page }) => {
    await page.goto("/")

    // Test navigation links
    await page.getByRole("link", { name: "Services" }).first().click()
    await expect(page).toHaveURL("/services")
    await expect(page.getByRole("heading", { name: "Our Services" })).toBeVisible()

    await page.getByRole("link", { name: "Our Work" }).first().click()
    await expect(page).toHaveURL("/work")
    await expect(page.getByRole("heading", { name: /See the.*WELLSTEAD.*difference/i })).toBeVisible()

    await page.getByRole("link", { name: "Testimonials" }).first().click()
    await expect(page).toHaveURL("/testimonials")

    await page.getByRole("link", { name: "Contact" }).first().click()
    await expect(page).toHaveURL("/contact")
    await expect(page.getByRole("heading", { name: "Contact Us" })).toBeVisible()
  })
})

test.describe("Accessibility", () => {
  test("should have proper focus management", async ({ page }) => {
    await page.goto("/")

    // Tab through navigation
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    // Should be able to navigate with keyboard
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName)
    expect(["A", "BUTTON"]).toContain(focusedElement)
  })

  test("BeforeAfterSlider should be keyboard accessible", async ({ page }) => {
    await page.goto("/work")

    // Find the slider (it should have role="slider")
    const slider = page.locator('[role="slider"]').first()
    await slider.focus()

    // Should be able to use arrow keys
    const initialValue = await slider.getAttribute("aria-valuenow")
    await page.keyboard.press("ArrowRight")
    const newValue = await slider.getAttribute("aria-valuenow")

    // Value should have changed
    expect(Number(newValue)).toBeGreaterThan(Number(initialValue))
  })
})
