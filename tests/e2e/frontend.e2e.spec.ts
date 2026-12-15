import { expect, test } from '@playwright/test'

test.describe('Sitio público', () => {
  test('Inicio muestra el hero, el nombre resaltado y el aviso sanitario', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Bismuto Nanomedicamentos/)
    await expect(page.locator('h1').first()).toContainText('ciencia mexicana')
    await expect(page.locator('.hero .brand')).toHaveText('Bismuto Nanomedicamentos')
    await expect(page.locator('.f-sanitario')).toContainText('registro sanitario')
  })

  test('cambia a inglés', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('group', { name: 'Idioma' }).getByRole('link', { name: 'EN' }).click()
    await expect(page).toHaveURL(/\/en$/)
    await expect(page.locator('h1').first()).toContainText('Mexican science')
  })

  test('la ficha de desarrollo no muestra precio y enlaza al formulario', async ({ page }) => {
    await page.goto('/desarrollos/hidrogel-cancer-de-prostata')
    await expect(page.locator('h1')).toContainText('Hidrogel')
    await expect(page.locator('.badge-status')).toContainText('en trámite')
    await expect(page.locator('body')).not.toContainText('$')
    await page.getByRole('link', { name: 'Solicitar información' }).first().click()
    await expect(page).toHaveURL(/\/contacto\?desarrollo=/)
  })

  test('el formulario valida y entrega un folio', async ({ page }) => {
    await page.goto('/contacto')
    await page.getByRole('button', { name: 'Enviar solicitud' }).click()
    await expect(page.getByText('Escribe tu nombre.')).toBeVisible()

    await page.getByLabel('Nombre completo *').fill('Prueba E2E')
    await page.getByLabel('Correo electrónico *').fill('e2e@bismuto.test')
    await page.getByLabel('Mensaje *').fill('Mensaje de prueba automatizada.')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: 'Enviar solicitud' }).click()
    await expect(page.getByRole('status')).toContainText(/BIS-\d{4}-\d{4}/)
  })
})
