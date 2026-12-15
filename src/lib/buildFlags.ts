/**
 * En el build de la imagen Docker (GitHub Actions) no hay base de datos.
 * Con BUILD_WITHOUT_DB=true no se pre-generan páginas: se crean con la primera
 * visita y quedan en caché (ISR), y se regeneran al publicar desde el panel.
 */
export const buildWithoutDb = process.env.BUILD_WITHOUT_DB === 'true'
