import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
})

test.describe('Form Layouts Page', () => {
    test.describe.configure({ retries: 2 })
    test.beforeEach(async ({ page }) => {
        await page.getByText("Forms").click()
        await page.getByText("Form Layouts").click()
    })

    test('input fields', async ({ page }) => {
        const usingTheGridEmailInput = await page.locator('nb-card', { hasText: "Using the Grid" }).filter({ has: page.locator('.status-primary') }).getByPlaceholder('email')
        await usingTheGridEmailInput.fill("nikkiduku@gmail.com1")
        //await usingTheGridEmailInput.clear()
        //await usingTheGridEmailInput.pressSequentially("nikkiduku@gmail.com", {delay: 100})

        const inputValue = await usingTheGridEmailInput.inputValue()
        expect(inputValue).toEqual('nikkiduku@gmail.com')
    })

    test('radio buttons', async ({ page }) => {
        const usingTheGridEmailInput = await page.locator('nb-card', { hasText: "Using the Grid" }).filter({ has: page.locator('.status-primary') })
        await usingTheGridEmailInput.getByLabel('Option 1').check({ force: true })
        expect(usingTheGridEmailInput.getByLabel('Option 1')).toBeChecked()

        const option2Status = await usingTheGridEmailInput.getByRole('radio', { name: "Option 2" }).isChecked()
        expect(option2Status).toBeFalsy()
        await usingTheGridEmailInput.getByRole('radio', { name: "Option 2" }).check({ force: true })
        expect(await usingTheGridEmailInput.getByRole('radio', { name: "Option 2" })).toBeChecked()
    })
})

test.describe('Modal & Overlays', () => {

    test.beforeEach(async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()
    })

    test('checkboxes', async ({ page }) => {
        const allBoxes = page.getByRole('checkbox')

        for (const box of await allBoxes.all()) {
            await box.uncheck({ force: true })
            expect(await box.isChecked()).toBeFalsy()
        }
    })

    //test('checkboxes', async({page}) => {
    //const toasterConfiguration = page.locator('nb-card', {hasText: 'Toaster configuration'})
    //await page.getByRole('checkbox', {name: 'Hide on click'}).click()


    //    const allBoxes = page.getByRole('checkbox')
    //    for(const box of await allBoxes.all()){
    //        await box.check({force:true})
    //        expect(box.isChecked()).toBeTruthy()
    //    }             
    //})

    test('lists and dropdowns', async ({ page }) => {
        const dropDownMenu = page.locator('ngx-header nb-select')
        await dropDownMenu.click()

        //const optionList = page.getByRole('list').locator('nb-option')
        const optionList = page.locator('nb-option-list nb-option')
        expect(optionList).toHaveCount(4)
        await expect(optionList).toHaveText(['Light', 'Dark', 'Cosmic', 'Corporate'])
        //    await optionList.filter({ hasText: 'Cosmic' }).click()

        const header = page.locator('nb-layout-header')
        //await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)')

        const colors = {
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)"
        }

        //await dropDownMenu.click()
        //await dropDownMenu.click()
        for (const color in colors) {
            await optionList.filter({ hasText: color }).click()
            await expect(header).toHaveCSS('background-color', colors[color])
            if (color != "Corporate") {
                await dropDownMenu.click()
            }
        }
    })

    test('tooltips', async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Tooltip').click()
        const toolTipCard = page.locator('nb-card').filter({ hasText: 'Tooltip Placements' })

        await toolTipCard.getByRole('button', { name: 'Top' }).hover()
    })

    test('dialog boxes', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        //        page.on('dialog', dialog => {
        //            expect(dialog.message()).toEqual('Are you sure you want to delete?')
        //            dialog.accept()
        //        })

        page.on('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept(); // Clicks 'OK' or 'Accept'
        })

        await page.getByRole('table').locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
        await expect(page.locator('tbody tr').first()).not.toContainText('mdo@gmail.com')
    })

    test('web tables', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()
        const targetRow = page.getByRole("row", { name: 'twitter@outlook.com' })
        await targetRow.locator('.nb-edit').click()
        await targetRow.getByPlaceholder('Age').clear()
        await targetRow.getByPlaceholder('Age').fill('37')
        await targetRow.locator('.nb-checkmark').click()

        await page.locator('.ng2-smart-pagination').getByText('2').click()
        //await page.locator('ng2-smart-table-pager').getByText('2').click()

        const targetRowById = page.getByRole('row', { name: '11' }).filter({ has: page.locator('td').nth(1).getByText('11') })
        await targetRowById.locator('.nb-edit').click()

        const ages = ["20", "30", "40", "200"]


        for (const age of ages) {
            const ageCell = page.locator('input-filter').getByPlaceholder('Age')
            //const ageCell = page.getByRole('row').filter({ has: page.locator('th').nth(6).getByPlaceholder('Age') })
            await ageCell.fill(age)
            //await ageCell.clear()
            await page.waitForTimeout(1000)

            const ageRows = page.locator('tbody tr')
            //console.log(await ageRows.count())

            for (const ageRow of await ageRows.all()) {
                const ageValue = await ageRow.locator('td').last().textContent()
                //console.log(ageValue)

                if (age == '200') {
                    expect(await page.locator('tbody tr').textContent()).toContain('No data found')
                }
                else {
                    expect(ageValue).toEqual(age)
                }
            }
        }
    })

    test('date picker', async ({ page }) => {
        await page.getByTitle('Forms').click()
        await page.getByTitle('Datepicker').click()

        const calendarInputField = page.locator('nb-card-body').getByPlaceholder('Form Picker')
        await calendarInputField.click()

        let date = new Date()
        console.log(date.getDate().toString())
    })
})

test('sliders', async ({ page }) => {


    //    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    //    await tempGauge.evaluate(node => {
    //        node.setAttribute('cx', '9.044890428201999')
    //        node.setAttribute('cy', '143.42918022833138')
    //    })
    //    await tempGauge.click()

    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    await tempBox.scrollIntoViewIfNeeded()

    const box = await tempBox.boundingBox()
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2

    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 100, y)
    await page.mouse.move(x + 100, y + 100)
    await page.mouse.up()
    await expect(tempBox).toContainText('30')
})

test('testing iframes', async ({ page }) => {
    await page.goto("https://www.globalsqa.com/demo-site/draganddrop/")
    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
    await frame.locator('li h5', { hasText: 'High Tatras 2' }).dragTo(frame.locator(('#trash')))

    await frame.locator('li h5', { hasText: 'High Tatras 3' }).hover()
    await page.mouse.down()
    await frame.locator('#trash').hover()
    await page.mouse.up()

    await expect(frame.locator('#trash li h5')).toHaveText(['High Tatras 2', 'High Tatras 3'])

})