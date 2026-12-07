import { App, PluginSettingTab, Setting } from 'obsidian';
import MyPlugin from './main';

/** The settings this plugin saves. */
export interface MyPluginSettings {
	/** An example text setting. */
	folderPath: string;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: MyPluginSettings = {
	folderPath: '',
};

/** The plugin's tab in the Obsidian settings window. */
export class SampleSettingTab extends PluginSettingTab {
	plugin: MyPlugin;

	constructor(app: App, plugin: MyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	/** Builds the tab's content each time the user opens it. */
	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		
		new Setting(containerEl)
			.setName("Location")
			.setDesc("The path to the folder in which new Changelog files shall be created.")
			.addText((text) => {
				text.setPlaceholder("Changelogs")
				.setValue(this.plugin.settings.folderPath)
				.onChange(async (value) => {
					this.plugin.settings.folderPath = value;
					await this.plugin.saveSettings();
				});
			});
	}
}
