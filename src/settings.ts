import { App, PluginSettingTab, Setting, Value } from 'obsidian';
import MyPlugin from './main';

/** The settings this plugin saves. */
export interface MyPluginSettings {
	/** An example text setting. */
	folderPath: string;
	addTime: boolean;
	linkFilesDefault: boolean;
	addTag: boolean;
	tag: string;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: MyPluginSettings = {
	folderPath: '',
	addTime: false,
	linkFilesDefault: true,
	addTag: true,
	tag: "#changelog"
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
			.setName('Location')
			.setDesc(
				'The path to the folder in which new Changelog files shall be created.',
			)
			.addText((text) => {
				text.setPlaceholder('Changelogs')
					.setValue(this.plugin.settings.folderPath)
					.onChange(async (value) => {
						this.plugin.settings.folderPath = value;
						await this.plugin.saveSettings();
					});
			});

		new Setting(containerEl)
			.setName('Add time?')
			.setDesc(
				'Wheather or not to add a time stamp at the beginning of a new changelog comment',
			)
			.addToggle((togel) => {
				togel
					.setValue(this.plugin.settings.addTime)
					.onChange(async (value) => {
						this.plugin.settings.addTime = value;
						await this.plugin.saveSettings();
					});
			});

		new Setting(containerEl)
			.setName('Start "Linkinging files Checkbox" checked')
			.setDesc(
				'If this is enabled the checkbox for Linking the file to a Changelog comment will start Checked',
			)
			.addToggle((togel) => {
				togel
					.setValue(this.plugin.settings.linkFilesDefault)
					.onChange(async (Value) => {
						this.plugin.settings.linkFilesDefault = Value;
						await this.plugin.saveSettings();
					});
			});

		new Setting(containerEl)
			.setName('Add Tag?')
			.setDesc('Add a Tag to newly createt Changelog files')
			.addToggle((togel) => {
				togel
					.setValue(this.plugin.settings.addTag)
					.onChange(async (Value) => {
						this.plugin.settings.addTag = Value;
						await this.plugin.saveSettings();
						this.display();
					});
			});

		if (this.plugin.settings.addTag) {
			new Setting(containerEl)
				.setName('Set Tag')
				.setDesc(
					'The tag that is being createt at the top of a new Changelog ("#changelog" by default)',
				)
				.addText((text) => {
					text.setPlaceholder('Changelogs')
						.setValue(this.plugin.settings.tag)
						.onChange(async (value) => {
							this.plugin.settings.tag = value;
							await this.plugin.saveSettings();
						});
				});
			}
		
	}
}
