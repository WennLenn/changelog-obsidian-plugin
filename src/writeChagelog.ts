import { App, TFile } from 'obsidian';
import type { ChangeloggerSettings } from './settings';

export class writeChangelogs {

    static async write(changelogComment: string, app: App, settings: ChangeloggerSettings) {
            //adds timestamp
            if(settings.addTime === true) {
                changelogComment = "**" + new Date().toTimeString().slice(0, 5) + "** " + changelogComment;
            }

            // gets the filename for the changelog file and the path
            const fileName: string = new Date().toISOString().split("T")[0] + ".md";
            const file = app.vault.getAbstractFileByPath(settings.folderPath + "/" + fileName);

            //adds a tag
            if (file === null) {
                this.createFile(fileName, app, settings, changelogComment)
            } else if (file instanceof TFile) {
                //creates new changelog entry
                await app.vault.append(file, "\n- " + changelogComment)
            }
        }
    static async createFile(fileName: string, app: App, settings: ChangeloggerSettings, changelogComment: string) {

                let content: string = ""

                if(settings.createFromTemplate) {
                    const template = app.vault.getAbstractFileByPath(settings.templateLocation + ".md");
                    if(template instanceof TFile && template.extension === "md") {
                        content = await app.vault.read(template);
                    }
                }
                //creates new file 
                const newFile = await app.vault.create(settings.folderPath + "/" + fileName, content);
                
                //add Tag
                if(settings.addTag) {
                    let tag: string = settings.tag;
                    
                    if(tag[0] != "#") {
                        tag = "#" + tag;
                    }
                    await app.vault.append(newFile, tag + "\n");
                }

                //add Heading
                if(settings.addHeading) {
                    let heading: string = settings.heading;

                    if(heading[0] != "#") {
                        heading = "# " + heading;
                    }
                
                    await app.vault.append(newFile, heading + "\n");
                }
                //add first entry
                await app.vault.append(newFile, "- " + changelogComment)
    }
}