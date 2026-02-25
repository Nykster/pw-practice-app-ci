import { expect, test } from '@playwright/test'
import { assert } from 'console'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('navigate to datepicker page', async ({ page }) => {
    await page.getByText('Datepicker').click()
})

test('navigate to email', async ({ page }) => {
    await page.getByText('Form Layouts').click()
    await page.getByRole('textbox', { name: "email" }).first().fill("nikkiduku@gmail.com")
})

test('clicking on radio button', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    await page.locator('nb-radio-group nb-radio :text-is("Option 1")').click()
    await page.locator('nb-card-body').getByRole('button', { name: 'Sign In' }).first().click()
})

test('locating parent elements', async ({ page }) => {
    //await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('textbox', {name:'Email'}).fill('nikkiduku@gmail.com')
    //await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name:'Email'}).fill('nikkiduku@gmail.com')
    //await page.locator('nb-card').filter({hasText: 'Basic form'}).getByRole('textbox', {name: "Email"}).fill("nikki")
    //await page.locator('nb-card').filter({has: page.locator('.status-danger')}).getByRole('textbox', {name:"Password"}).click()

    await page.locator('nb-card').filter({ has: page.locator('nb-checkbox') }).filter({ hasText: 'Sign in' }).getByRole('textbox', { name: 'Email' }).fill("nikkiduku@gmail.com")
})

test('reusing the locators', async ({ page }) => {
    const inp = page.locator('nb-card').filter({ hasText: 'Basic form' })
    await inp.getByRole('textbox', { name: 'Email' }).fill("nikkiduku@gmail.com")
    await inp.getByRole('textbox', { name: 'Password' }).fill("Password123#")
    await inp.getByRole('button', { name: 'Submit' }).click()
})

test('extracting values', async ({ page }) => {
    const basicForm = page.locator('nb-card').filter({ has: page.locator('.status-danger') })
    const buttonText = await basicForm.getByRole('button', { name: 'Submit' }).textContent()
    expect(buttonText).toEqual('Submit')

    const usingTheGrid = page.locator('nb-card').filter({ hasText: 'Using the Grid' })
    const radioButtons = await usingTheGrid.locator('nb-radio').allTextContents()
    expect(radioButtons).toContain('Option 2')

    const emailField = basicForm.getByRole('textbox', { name: 'Email' })
    await emailField.fill("nikkiduku@gmail.com")
    const emailValue = await emailField.inputValue()
    expect(emailValue).toEqual("nikkiduku@gmail.com")

    const placeholderValue = await emailField.getAttribute('placeholder')
    expect(placeholderValue).toEqual('Emails')
})

test('assertions', async ({ page }) => {
    const basicFormButton = page.locator('nb-card').filter({ hasText: 'Basic form' }).locator('button')
    const buttonText = await basicFormButton.textContent()
    expect(buttonText).toContain("Submit")
    expect(basicFormButton).toHaveText("Submit")
})
