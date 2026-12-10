# Changelogger

An Obsidian plugin for quickly adding changelog entries to daily Markdown files.

Open a small input dialog, enter an entry, and press <kbd>Enter</kbd>. The plugin automatically adds the entry to a date-based changelog file in the format `YYYY-MM-DD.md`.

## Features

- Add changelog entries with a command or a configurable keyboard shortcut
- Create one changelog file per day
- Add optional timestamps to entries
- Optionally link the currently active note in an entry
- Add a configurable tag to newly created changelog files
- Choose the folder that contains the changelog files
- Add a configurable Heading to newly createt changelog files

## Usage

1. Open the Command Palette with <kbd>Ctrl/Cmd</kbd> + <kbd>P</kbd>.
2. Run **Create new Changelog Entry**.
3. Enter your changelog text in the dialog.
4. Optionally enable **link current note?**.
5. Press <kbd>Enter</kbd> to save the entry.

The plugin creates or updates a file in the configured changelog folder:

```markdown
#changelog
# Changelog
- **08:57** [[Changelog Test]]: Created new test note
```

If the entry is entered in a different note, the optional note link starts with that note's name. Existing entries are appended to the end of the same day's file.

## Settings

Open **Settings → Changelog Plugin** to configure:

| Setting | Description | Default |
| --- | --- | --- |
| **Location** | Folder in which the daily changelog files are created | Empty |
| **Add time?** | Add the local time before each entry | Off |
| **Start "Linking files Checkbox" checked** | Preselect the active-note link checkbox | Off |
| **Add Tag?** | Add a tag when creating a new daily changelog file | Off |
| **Set Tag** | Tag written at the top of a new file | `#Changelog` |
| **Add Heading** | Add a Heading when creating a new daily changelog file | Off |
| **Set Heading** | Heading written at the top of a new file | `# Changelog` |

The Location folder must already exist in your vault. For example, use `Changelogs` or `Daily/Changelogs`.

## Installation

### From this repository

1. Copy or clone this repository into `.obsidian/plugins/changelog-plugin` inside an Obsidian vault.
2. Run `npm install`.
3. Run `npm run build`.
4. Open **Settings → Community plugins** in Obsidian.
5. Enable **Changelog plugin**.

### Inside Obsidian
1. Open your Settings
2. Open the `Comunity plugins` tab
3. Click `Exit Restricted mode` (if not already done so)
4. Click `Browse`
5. Search for **Changelogger**
6. Install and enable the plugin

### Assign a hotkey

Open **Settings → Hotkeys**, search for **Create new Changelog Entry**, and assign your preferred shortcut.

## Screenshots

### Entry dialog

![Changelog entry dialog](atachments/bsp1.png)

### Generated changelog

![Generated daily changelog](atachments/bsp2.png)

## Development

```bash
npm install
npm run dev
```

Run a production build and lint checks with:

```bash
npm run build
npm run lint
```

## License

This repository is marked with the [0BSD license](https://opensource.org/license/0bsd/) in `package.json`.
