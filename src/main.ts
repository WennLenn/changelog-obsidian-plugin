import {
	Modal,
	Plugin,
	TFile,
	App
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	MyPluginSettings,
	SampleSettingTab,
} from './settings';

// Remember to rename these classes and interfaces!

/**
 * The plugin's entry point. Obsidian creates one instance of this class
 * when the plugin is enabled and calls {@link MyPlugin.onload}.
 */
export default class MyPlugin extends Plugin {
	/** The current settings, loaded in {@link MyPlugin.onload}. */
	settings!: MyPluginSettings;


	/**
	 * Called when the plugin is enabled. Register commands, views and
	 * event handlers here, so Obsidian can remove them when the plugin
	 * is disabled.
	 */
	async onload() {
		this.addCommand({
			id: "create-changelog-entry",
			name: "Create new Changelog Entry",
			callback: () =>  {
				new ChangelogModal(this.app, this.settings).open();
			}
		})
		await this.loadSettings();
		this.addSettingTab(new SampleSettingTab(this.app, this));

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
			(await this.loadData()) as Partial<MyPluginSettings>,
		);
	}

	/** Saves the current settings to the plugin's `data.json`. */
	async saveSettings() {
		await this.saveData(this.settings);
	}
}

export class ChangelogModal extends Modal {
    settings: MyPluginSettings;

	constructor(app: App, settings: MyPluginSettings) {
		super(app);
		this.settings = settings;
	}
	
	onOpen() {
		// Creates the headline and the field for input text
        this.contentEl.createEl("h2", {text: "Create a new Changelog entry"});
        let changelogComment = this.contentEl.createEl("input", {type: "text"});
		
		// Creates Checkbox for linking files
		let addLinkToCurrentFile;

		if (this.app.workspace.getActiveFile() != null) {
			const container = this.contentEl.createEl("div");
			container.style.marginTop = "12px";
			addLinkToCurrentFile = container.createEl("input", {type: "checkbox"});
			addLinkToCurrentFile.checked = this.settings.linkFilesDefault;
			container.createEl("label", {text: "link current note?"})
		} else {
			addLinkToCurrentFile = null;
		}

		// focuses the box in which a coment can be entered so user can type without first clicking on it
		changelogComment.focus();
		// when pressing enter execute logic (writeChangelogs())
		changelogComment.addEventListener("keydown", (event) => {if (event.key === "Enter") {
			if(changelogComment.value != "") {
				this.close();
				if (addLinkToCurrentFile != null && addLinkToCurrentFile.checked){
					//remove the extension if it is a md file
					if (this.app.workspace.getActiveFile()?.extension == "md") {
						changelogComment.value = "[[" + this.app.workspace.getActiveFile()?.basename + "]]: " + changelogComment.value;
					} else {
						changelogComment.value = "[[" + this.app.workspace.getActiveFile() + "]]: " + changelogComment.value;
					}
					
					// execute the writeChangelogs method
					this.writeChangelogs(changelogComment.value);
				} else {
					this.writeChangelogs(changelogComment.value);
				}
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
			let tag: string = "";
			if (this.settings.addTag){
				tag = this.settings.tag;

				if(tag[0] != "#") {
					tag = "#" + tag;
				}
			}

			//creates new file with tag with or without tag
			await this.app.vault.create(this.settings.folderPath + "/" + fileName, tag + "\n- " + changelogComment);
		} else if (file instanceof TFile) {
			//creates new changelog entry
			await this.app.vault.append(file, "\n- " + changelogComment)
		}
	}
}