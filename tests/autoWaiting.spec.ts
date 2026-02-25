import {test, expect} from '@playwright/test'

test.beforeEach(async({page}) => {
    await page.goto('https://uitestingplayground.com/ajax   ')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('auto-waiting', async({page}) => {
    await page.getByRole('button', {name: 'Button Triggering AJAX Request'}).click()
    await page.getByText('Button Triggering AJAX Request').click()
})