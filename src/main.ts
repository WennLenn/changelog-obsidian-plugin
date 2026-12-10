import {
	Modal,
	Plugin,
	TFile,
	App
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	ChangeloggerSettings,
	ChangeloggerSettingTab,
} from './settings';

/**
 * The plugin's entry point. Obsidian creates one instance of this class
 * when the plugin is enabled and calls {@link ChangeloggerPlugin.onload}.
 */
export default class ChangeloggerPlugin extends Plugin {
	/** The current settings, loaded in {@link ChangeloggerPlugin.onload}. */
	settings!: ChangeloggerSettings;


	/**
	 * Called when the plugin is enabled. Register commands, views and
	 * event handlers here, so Obsidian can remove them when the plugin
	 * is disabled.
	 */
	async onload() {
		this.addCommand({
			id: "create-changelog-entry",
			name: "Create new changelog entry",
			callback: () =>  {
				new ChangelogModal(this.app, this.settings).open();
			}
		})
		await this.loadSettings();
		this.addSettingTab(new ChangeloggerSettingTab(this.app, this));

	}
	
	

	/**
	 * Called when the plugin is disabled. Anything registered with the
	 * `register*` helpers is cleaned up automatically.
	 */
	onunload() {}

	/**
	 * Loads the saved settings, filling in a default for every value that
	 * has not been saved yet.
	 */
	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<ChangeloggerSettings>,
		);
	}

	/** Saves the current settings to the plugin's `data.json`. */
	async saveSettings() {
		await this.saveData(this.settings);
	}
}

export class ChangelogModal extends Modal {
    settings: ChangeloggerSettings;

	constructor(app: App, settings: ChangeloggerSettings) {
		super(app);
		this.settings = settings;
	}
	
	onOpen() {
		// Creates the headline and the field for input text
        this.contentEl.createEl("h2", {text: "Create a new changelog entry"});
        let changelogComment = this.contentEl.createEl("input", {type: "text"});
		
		// Creates Checkbox for linking files
		let addLinkToCurrentFile;

		if (this.app.workspace.getActiveFile() != null) {
			const container = this.contentEl.createDiv({
				cls: "changelog-modal-link-container",
			});
			addLinkToCurrentFile = container.createEl("input", {type: "checkbox"});
			addLinkToCurrentFile.checked = this.settings.linkFilesDefault;
			container.createEl("label", {text: "Link current note?"})
		} else {
			addLinkToCurrentFile = null;
		}

		// focuses the box in which a coment can be entered so user can type without first clicking on it
		changelogComment.focus();
		// when pressing enter execute logic (writeChangelogs())
		changelogComment.addEventListener("keydown", (event) => {if (event.key === "Enter") {
			if(changelogComment.value != "") {
				event.preventDefault();
				this.close();
				const activeFile = this.app.workspace.getActiveFile();
				if (addLinkToCurrentFile?.checked && activeFile) {
					const linkTarget = activeFile.extension === "md" ? activeFile.basename : activeFile.path;
					changelogComment.value = `[[${linkTarget}]]: ${changelogComment.value}`;
				}
				void this.writeChangelogs(changelogComment.value);
			}
		}});

    }

    onClose(): void {
        this.contentEl.empty();
    }

	async writeChangelogs(changelogComment: string) {
		//adds timestamp
		if(this.settings.addTime === true) {
			changelogComment = "**" + new Date().toTimeString().slice(0, 5) + "** " + changelogComment;
		}

		// gets the filename for the changelog file and the path
		const fileName: string = new Date().toISOString().split("T")[0] + ".md";
		const file = this.app.vault.getAbstractFileByPath(this.settings.folderPath + "/" + fileName);

		//adds a tag
		if (file === null) {

			//creates new file 
			const newFile = await this.app.vault.create(this.settings.folderPath + "/" + fileName, "");
			
			//add Tag
			if(this.settings.addTag) {
				let tag: string = this.settings.tag;
				
				if(tag[0] != "#") {
					tag = "#" + tag;
				}
				await this.app.vault.append(newFile, tag + "\n");
			}

			//add Heading
			if(this.settings.addHeading) {
				let heading: string = this.settings.heading;

				if(heading[0] != "#") {
					heading = "# " + heading;
				}
			
				await this.app.vault.append(newFile, heading + "\n");
			}
			//add first entry
			await this.app.vault.append(newFile, "- " + changelogComment)
		} else if (file instanceof TFile) {
			//creates new changelog entry
			await this.app.vault.append(file, "\n- " + changelogComment)
		}
	}
}