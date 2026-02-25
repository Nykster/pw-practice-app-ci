import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class FormLayoutsPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    async submitUsingTheGridFormWithCredentialsAndSelectOption(email: string, password: string, optionText: string) {
        const usingTheGridForm = this.page.locator('nb-card', { hasText: "Using the Grid" })
        await usingTheGridForm.locator('#inputEmail1').fill(email)
        await usingTheGridForm.locator('#inputPassword2').fill(password)
        await usingTheGridForm.getByRole('radio', { name: optionText }).check({ force: true })
        await usingTheGridForm.getByRole('button').click()
    }

    async submitInlineFormWithNameEmailAndCheckbox(name: string, email: string, rememberMe: boolean) {
        const inLineForm = this.page.locator('nb-card', { hasText: 'Inline form' })
        await inLineForm.getByPlaceholder('Jane Doe').fill(name)
        await inLineForm.getByPlaceholder('Email').fill(email)
        if (rememberMe)
            await inLineForm.getByRole("checkbox").check({ force: true })
        await inLineForm.getByRole('button').click()
    }
}