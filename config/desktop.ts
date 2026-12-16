import type { Context } from '@mokyabun/dotori'

export default (ctx: Context) => {
    // yabai + skhd
    ctx.brew.tap('koekeishiya/formulae')
    // yabai is built from mokyabun/yabai (branch macos27) in ~/Developer/oss/yabai: upstream's
    // scripting addition does not support macOS 27, and a brew install would overwrite that build.
    ctx.brew.install('koekeishiya/formulae/skhd')
    ctx.file.symlink('~/.config/yabai', '../dotfiles/yabai')
    ctx.file.symlink('~/.config/skhd', '../dotfiles/skhd')

    // Dependencies for Hammerspoon
    ctx.brew.cask('font-jetbrains-mono-nerd-font')
    ctx.brew.install('macmon')

    // Hammerspoon
    ctx.brew.cask('hammerspoon')
    ctx.file.symlink('~/.config/hammerspoon', '../hammerspoon')
    ctx.macos.defaults('hammerspoon', 'org.hammerspoon.Hammerspoon', {
        MJConfigFile: '~/.config/hammerspoon/init.lua',
    })

    // Jankeyborder
    ctx.brew.tap('felixkratz/formulae')
    ctx.brew.trustFormula('felixkratz/formulae/borders')

    ctx.brew.install('borders')
    ctx.file.symlink('~/.config/borders', '../dotfiles/borders')
}
