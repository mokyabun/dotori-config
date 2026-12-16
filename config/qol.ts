import type { Context } from '@mokyabun/dotori'

export default (ctx: Context) => {
    ctx.brew.cask('brave-browser')

    // ctx.brew.cask('parsec')

    // ctx.brew.cask('bambu-studio')
    // ctx.brew.cask('blender')
    ctx.brew.cask('keka')
    ctx.brew.cask('iina')
}
