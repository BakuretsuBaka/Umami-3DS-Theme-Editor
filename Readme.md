[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-bakubaka-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/bakubaka)

<div align="center">

<img src="docs/icon.png" width="128" height="128" alt="Umami 3DS Theme Editor icon">

# Umami 3DS Theme Editor

**Make custom themes for the Nintendo 3DS HOME Menu, on Windows, macOS and Linux.**

[![Latest release](https://img.shields.io/github/v/release/BakuretsuBaka/Umami-3DS-Theme-Editor?label=download&color=e8382f)](https://github.com/BakuretsuBaka/Umami-3DS-Theme-Editor/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/BakuretsuBaka/Umami-3DS-Theme-Editor/total?color=f2a33a)](https://github.com/BakuretsuBaka/Umami-3DS-Theme-Editor/releases)
[![Build](https://github.com/BakuretsuBaka/Umami-3DS-Theme-Editor/actions/workflows/build.yml/badge.svg)](https://github.com/BakuretsuBaka/Umami-3DS-Theme-Editor/actions/workflows/build.yml)
[![License: MIT](https://img.shields.io/github/license/BakuretsuBaka/Umami-3DS-Theme-Editor?color=4c7a9e)](LICENSE)
![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-555)

[Download](#download) · [Features](#features) · [Building](#building) · [Credits](#credits)

<img src="docs/editor.png" alt="The editor: colour sets on the left, a live preview of both 3DS screens on the right">

</div>

Wallpapers, colours, folder and icon textures, sound effects and background music, with a live preview of both screens that
behaves like the real HOME Menu. Self-contained builds for **x64 and ARM64**, on **.NET 8**: nothing else to install.

> Umami is a fork of [usagirei/3DS-Theme-Editor](https://github.com/usagirei/3DS-Theme-Editor) (MIT). The original WPF /
> .NET Framework 4.5 application was ported to [Avalonia](https://avaloniaui.net/) and [SkiaSharp](https://github.com/mono/SkiaSharp);
> the theme format library is unchanged apart from the .NET 8 move.

## Download

Get the package for your system from the [**latest release**](https://github.com/BakuretsuBaka/Umami-3DS-Theme-Editor/releases/latest).

| System | File |
|---|---|
| Windows 10/11 (every PC, ARM laptops included) | `…-win-x64-setup.exe` |
| macOS, Apple Silicon | `…-osx-arm64.dmg` |
| macOS, Intel | `…-osx-x64.dmg` |
| Linux (x86-64) | `…-linux-x64.tar.gz` |
| Linux (ARM64, e.g. Raspberry Pi 4/5) | `…-linux-arm64.tar.gz` |

**Updates:** the installed Windows version and the macOS app update themselves: Umami offers new versions at start (or in
*About*), downloads the right file, checks its SHA-256 checksum and restarts as the new version. Portable and Linux copies
point you to the download page.

<details>
<summary><b>Windows:</b> installer or portable</summary>

Run the `setup.exe`: it installs for your user only (no admin rights needed), adds a Start menu entry and an uninstaller,
and installing a newer one updates in place. Windows SmartScreen may warn about an unknown publisher (the installer is not
code-signed): choose *More info* → *Run anyway*.

Prefer no installation? Extract the `…-portable.zip` anywhere and start `UmamiThemeEditor.exe`.
</details>

<details>
<summary><b>macOS:</b> "the app is damaged" or "unidentified developer"</summary>

Open the `.dmg` and drag the app to *Applications*. The app is ad-hoc signed but not notarized (there is no paid Apple developer
account behind it), so macOS may refuse to open it at first. Fix it once with

```bash
xattr -dr com.apple.quarantine "/Applications/Umami 3DS Theme Editor.app"
```

or right-click the app and choose *Open*.
</details>

<details>
<summary><b>Linux:</b> requirements</summary>

Extract the archive and run `./UmamiThemeEditor`. It needs a desktop with X11 or XWayland, and `libfontconfig`.
For the *screen* eyedropper, install one of `grim`, `gnome-screenshot`, `spectacle`, `maim`, `scrot` or ImageMagick `import`
(without one, colour picking is limited to the editor window).
</details>

## Features

### Live preview

<table>
<tr>
<td width="50%"><img src="docs/preview.png" alt="Top and bottom screen preview"></td>
<td width="50%"><img src="docs/preview-folder.png" alt="Preview with a folder opened"></td>
</tr>
<tr>
<td align="center"><sub>The HOME Menu with the theme applied</sub></td>
<td align="center"><sub>Opening a folder</sub></td>
</tr>
</table>

* **Interactive, like the console:** click an icon to move the cursor, click it again (or press *Open*) to open a folder or launch it,
  flip wallpaper pages with the arrow button, and leave a folder with *Close* / back. Buttons show their pressed state while you hold
  them, the cursor slides, and folders open with a short transition. Arrow keys, Enter and Esc work too.
* **Zoom and swipe:** the two buttons in the top-right corner switch between 1 and 6 rows of icons (or `+` / `−`), and dragging the
  icons sideways flips pages. In the one-row layout the selected title's name appears in a bubble, in the theme's *Game Text* colours.
* **Hear it:** the theme's own **sound effects** play as you click around (cursor, launch, folder, close, page flips, lid), and
  there is a *Lid* button. Animated wallpapers can be toggled.
* **Drop to apply:** drop an image straight onto the top or bottom screen to use it as the wallpaper, or a theme anywhere in the window to open it.

### Editing

* **Undo / redo** for every edit: colours, flags, textures, sound effects and the theme info
  (*Edit* menu, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z` or `Ctrl+Y`).
* **Never lose work:** the title bar marks unsaved changes with `*`, and New, Open and closing the window ask before discarding them.
* **Images of any size:** pictures that don't have the exact texture size are fitted for you, by *crop to fill* or *stretch*.
  The editor picks the wide or the single-screen layout from the image's shape.
* **Both Screens, One Picture:** one image is split across the top and bottom screen, leaving out the strip hidden behind the
  hinge of the console you pick (3DS, 3DS XL, 2DS, New 3DS, New 3DS XL or New 2DS XL), and both screens can be exported as one
  picture again.
* **Auto Colors:** one click picks every colour of the theme from the top and bottom screen images, in four styles (Light, Dark,
  Vivid, Soft), with readable text guaranteed; Undo brings your colours back. Switching on a colour flag whose colours were never set
  now gives matching colours instead of pitch black.
* **Colours and Flags tabs:** collapsible colour sets, a filter box to find a setting fast (`Esc` clears it), and
  *Copy all colors* / *Paste colors* in a colour set's right-click menu to move a whole colour scheme between sets or themes.
* **Image palette:** pick colours from the (up to) 20 most used colours of the wallpapers, or with the eyedropper from anywhere on screen.
* **Status bar:** where the theme is saved, whether there are unsaved changes, and the music / sound effect sizes against the HOME
  Menu limits (orange when over).
* Every top/bottom render mode and frame type, folder and icon colours and textures, image dithering and edge bleed, and
  **SMDH** (`info.smdh`) generation.

### Resource library

<img src="docs/library.png" alt="The resource library with folder textures and colour variations">

* Ready-made **folder textures, icon textures, sound effect sets and music**, applied to the open theme with one click, with search,
  audio preview and **colour variations** for textures: one click turns the texture's main colour into one of 8 real colours
  (shading kept, other colours untouched; click the preview to pick another colour), plus clean hue / saturation / brightness
  sliders.
* The ready-made presets are an **optional download** (the resource pack, about 175 MB), so the editor itself stays small: the
  library window offers it with one click, checks it against its SHA-256 checksum, keeps it in your settings folder across updates,
  and tells you when a newer pack is out. *Import → Remove resource pack* deletes it again.
* **Search Themezer too:** *Also search Themezer* lists matching themes from Themezer after your own library: music by its BGM
  info (with a preview to listen to), folders, file icons and sound effects by the theme's name (only themes that really have
  them). Pick one to recolour, listen, use it in your theme or keep it in your library.
* **Build your own:** *Add themes folder...* imports everything from a folder of theme ZIPs or theme folders. Textures and sound
  effects are de-duplicated and music is copied in, so the library is self-contained and the source ZIPs can be deleted afterwards.
* **Share:** export and import resources as `.umamipack` files (validated on import) or as plain files (BCSTM, sound BIN, PNG textures).
* **Tidy up:** *Show* lists everything, only the built-in presets, or only your own imports. Your own items can be removed one by one,
  and *Import → Free Up Space...* deletes your imports, or everything including the presets.

### Music and sound effects

* **BGM conversion:** *Music → Import Audio* turns **WAV, MP3, OGG, BCSTM, BFSTM, BRSTM, BCWAV, DSP, IDSP, ADX** and **HPS** into a
  theme-ready `BGM.BCSTM` (DSP-ADPCM or PCM16, mono mix-down, resampling, loop points), checks the 3,371,008-byte HOME Menu limit,
  and exports the music as WAV or BCSTM again.
* **CWAV sound-effect manager:** converts WAV / MP3 / OGG to CWAV itself; no external `ctr_WaveConverter` or `vgmstream` needed.
* **In-app playback** on every platform (OpenAL Soft).

### Saving and sharing

* **Theme ZIP:** *File → Export Theme ZIP* (`Ctrl/Cmd+E`) writes a Theme Plaza / Themezer ready package (theme, music, icon,
  a fresh preview and the name). Open or drop such a ZIP to unpack and load it.
* **Upload to Themezer:** *File → Upload to Themezer...* uploads the theme with name (up to Themezer's 32 characters),
  description, tags, music info, public or private, and the *Uses AI-generated images* flag. If you already uploaded a theme with
  the same name, you can replace it (its page, link, downloads and likes stay) or keep both. Parts taken from other Themezer
  themes, and the theme an edit started from, are credited in the description automatically, as long as they are unchanged. You sign in on Themezer's own page in your browser and allow Umami (a registered Themezer app, OAuth with PKCE),
  so Discord and Google accounts work too and Umami never sees your password. The access token is kept in the system's password
  vault (Keychain, Credential Manager or the Secret Service on Linux) for the next start; *Log out* revokes it, and you can also
  remove Umami under connected apps in your Themezer account.
* **Open from the Web:** *File → Open from the Web...* downloads a theme from **Themezer** (quick ID like `T1A20D` or a link),
  **3DSThem.es**, **Theme Plaza** (theme number or link) or **Nintendo's official themes** (by region and number, such as
  `EU-6`) and opens it. A second box searches all of them by name as you type. Signed in to Themezer, searches include what
  your account may see. 3DSThem.es themes come from its
  [archive.org copy](https://archive.org/details/3dsthem.es-archive); Theme Plaza themes from the
  [archive.org copy](https://archive.org/details/3ds-theme-plaza-archive) of its adult section, otherwise from the Wayback
  Machine's copy of the download (only themes someone archived). The theme sits in a temporary folder: *Save* asks where to
  keep it, and the download is deleted when you move on.
* **Send to CHMM2:** push the theme to the console over the network.
* **Install on 3DS (QR Code):** *File → Install on 3DS (QR Code)...* puts the theme on Themezer as a temporary, unpublished
  install and shows a QR code for Anemone3DS to scan.
* **Audio checks:** before saving, exporting, uploading or sending, Umami warns once if the music is too large, mono or not
  looping, or the sound effects are too large.
* **Fast saving:** the LZ11 compressor finds matches with a hash chain instead of a brute-force search, about 50× faster with
  byte-identical output, so saving, exporting and sending never freeze the window.
* Saving also writes a fresh `preview.png` and `info.smdh` next to the theme.
* Remembers the window size and the last folder, *File → Show in File Manager*, and a recent files list
  (*Clear List*; entries whose file is gone are removed when clicked).

### Languages

English, Deutsch, Español, Français, Italiano, Nederlands, Polski, Português (Brasil), Svenska, Türkçe, Русский, 日本語, 한국어,
简体中文 and 繁體中文 (*Language* menu, takes effect on the next start).

## Building

Requires the [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0).

```bash
dotnet build Umami3DSThemeEditor.sln
dotnet test  Umami3DSThemeEditor.sln
dotnet run --project src/ThemeEditor.App
# packages for all platforms:
bash packaging/package.sh 2.0.0
```

| Path | Contents |
|---|---|
| `src/ThemeEditor.Common` | Theme / SMDH / texture / LZ11 library, `Audio/BcstmConverter`, `Audio/CwavConverter` |
| `src/ThemeEditor.App` | Avalonia UI (the previews are rendered with SkiaSharp in `Previews/`) |
| `tests/ThemeEditor.Tests` | xUnit tests, including headless UI renders |
| `tools/` | `make_resx.py` / `gen_resources.py`: the localization pipeline (`tools/i18n/*.txt`) |

### Adding or improving a translation

Edit or create `tools/i18n/<culture>.txt` (`Key=Value`, `\n` for a line break; missing keys fall back to English), then run

```bash
python3 tools/make_resx.py && python3 tools/gen_resources.py
```

New languages must also be added to `MainWindow.Languages`. Most translations were machine-assisted, so corrections from
native speakers are very welcome.

<details>
<summary><b>Notes on the port</b></summary>

* WPF's pixel shader (`WarpEffect`) and `Viewport3D` don't exist outside Windows, so the animated top-screen pattern is a CPU port
  of the shader, and the 3D folder is drawn by a small software rasteriser.
* The original self-updater was replaced: the installed Windows version and the macOS app download a new release, check its
  SHA-256 checksum and restart as the new version; other copies point to the download page.
* Settings live in `~/.config/UmamiThemeEditor/settings.json` (Linux/macOS) or `%AppData%\UmamiThemeEditor\settings.json` (Windows).
</details>

## Credits

* **Usagirei**: original 3DS Theme Editor (MIT)
* **Reisyukaku**: [YATA] (LZ11, texture decoding) · **kwsch**: [pk3DS] · **Barubary**: [DSDecmp]
* **3dbrew**: [file format documentation](https://www.3dbrew.org/wiki/)
* **VGAudio** (Alex Barney, MIT): BCSTM / DSP-ADPCM · **NLayer**, **NVorbis**: MP3 / OGG decoding
* **Avalonia**, **SkiaSharp**, **OpenAL Soft** (via Silk.NET)
* **beelzy**: [Kame Editor] (GPL-3.0) inspired the collapsible colour sets and copying colour schemes between sets.
  No Kame Editor code is included: it is C++/Qt, and copying GPL code would require relicensing this MIT project under the GPL,
  so the ideas were implemented from scratch.

[YATA]:https://github.com/Reisyukaku/YATA
[DSDecmp]:https://github.com/Barubary/dsdecmp/tree/master/CSharp/DSDecmp
[pk3DS]:https://github.com/kwsch/pk3DS/blob/master/pk3DS/3DS/LZSS.cs
[Kame Editor]:https://gitlab.com/beelzy/kame-editor

## License

MIT, see [LICENSE](LICENSE). Original © 2016 Usagirei; modifications © 2026 Umami contributors.
