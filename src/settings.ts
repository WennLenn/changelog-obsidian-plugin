import { App, PluginSettingTab, Setting } from 'obsidian';
import ChangeloggerPlugin from './main';

/** The settings this plugin saves. */
export interface ChangeloggerSettings {
	folderPath: string;
	addTime: boolean;
	linkFilesDefault: boolean;
	addTag: boolean;
	tag: string;
	addHeading: boolean;
	heading: string;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: ChangeloggerSettings = {
	folderPath: '',
	addTime: false,
	linkFilesDefault: false,
	addTag: false,
	tag: "#Changelog",
	addHeading: false,
	heading: "# Changelog"
};

/** The plugin's tab in the Obsidian settings window. */
export class ChangeloggerSettingTab extends PluginSettingTab {
	plugin: ChangeloggerPlugin;

	constructor(app: App, plugin: ChangeloggerPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions() {
		return [
			{
				name: 'Location',
				desc: 'The path to the folder in which new changelog files shall be created.',
				control: {
					type: 'text',
					key: 'folderPath',
					placeholder: 'Changelogs',
				},
			},
			{
				name: 'Add time?',
				desc: 'Whether to add a timestamp at the beginning of a new changelog entry.',
				control: {
					type: 'toggle',
					key: 'addTime',
				},
			},
			{
				name: 'Start "linking files" checkbox checked',
				desc: 'If enabled, the checkbox for linking the current note to an entry starts checked.',
				control: {
					type: 'toggle',
					key: 'linkFilesDefault',
				},
			},
			{
				name: 'Add tag?',
				desc: 'Add a tag to newly created changelog files.',
				control: {
					type: 'toggle',
					key: 'addTag',
				},
			},
			{
				name: 'Set tag',
				desc: 'The tag written at the top of a new changelog file ("#changelog" by default).',
				visible: () => this.plugin.settings.addTag,
				render: (setting: Setting) => {
					setting.setClass('set-tag-setting-container');
					setting.addText((text) =>
						text
							.setPlaceholder('Changelogs')
							.setValue(this.plugin.settings.tag)
							.onChange(async (value) => {
								this.plugin.settings.tag = value;
								await this.plugin.saveSettings();
							})
					);
				},
			},
			{
				name: "Add Heading?",
				
				desc: "Add a Heading in the top of a new File",
				control: {
					type: "toggle",
					key: "addHeading"
				}
			},
			{
				name: "Set Heading",
				desc: 'The heading written at the top of a new changelog file ("# ChangeLog" by default.\nYou can use Hashtags "#" to change the type of Heading',
				visible: () => this.plugin.settings.addHeading,
				render: (setting: Setting) => {
					setting.setClass('set-heading-setting-container');
					setting.addText((text) =>
						text
							.setPlaceholder('# Changelog Entrys')
							.setValue(this.plugin.settings.tag)
							.onChange(async (value) => {
								this.plugin.settings.tag = value;
								await this.plugin.saveSettings();
							})
					);
				},
			}
		];
	}

	// Keep the imperative settings UI for Obsidian versions before 1.13.
	/** Builds the tab's content each time the user opens it. */
	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Location')
			.setDesc(
				'The path to the folder in which new changelog files shall be created.',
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
				'Whether to add a timestamp at the beginning of a new changelog entry.',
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
			.setName('Start "linking files" checkbox checked')
			.setDesc(
				'If enabled, the checkbox for linking the current note to an entry starts checked.',
			)
			.addToggle((togel) => {
				togel
					.setValue(this.plugin.settings.linkFilesDefault)
					.onChange(async (value) => {
						this.plugin.settings.linkFilesDefault = value;
						await this.plugin.saveSettings();
					});
			});

		new Setting(containerEl)
			.setName('Add tag?')
			.setDesc('Add a tag to newly created changelog files.')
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
			const tagContainer = containerEl.createDiv({cls: "set-tag-setting-container"});
			
			new Setting(tagContainer)
				.setName('Set tag')
				.setDesc(
					'The tag written at the top of a new changelog file ("#Changelog" by default).',
				)
				.addText((text) => {
					text.setPlaceholder('#Changelogs')
						.setValue(this.plugin.settings.tag)
						.onChange(async (value) => {
							this.plugin.settings.tag = value;
							await this.plugin.saveSettings();
						});
				});
			}
		
		new Setting(containerEl)
			.setName("Add Heading?")
			.setDesc(
				"Add a Heading in the top of a new File"
			)
			.addToggle((togel) => {
				togel.setValue(this.plugin.settings.addHeading)
				.onChange(async (value) => {
					this.plugin.settings.addHeading = value;
					await this.plugin.saveSettings();
					this.display();
				});
			});

		if(this.plugin.settings.addHeading) {
			const headingContainer = containerEl.createDiv({cls: "set-heading-setting-container"});

			new Setting(containerEl)
				.setName("Set Heading")
				.setDesc(
					'The heading written at the top of a new changelog file ("# ChangeLog" by default.\nYou can use Hashtags "#" to change the type of Heading'
				)
				.addText((text) => {
					text.setPlaceholder("# Changelogs")
						.setValue(this.plugin.settings.heading)
						.onChange(async (value) => {
							this.plugin.settings.heading = value;
							this.plugin.saveSettings();
						});
				});
		}
	}
}
