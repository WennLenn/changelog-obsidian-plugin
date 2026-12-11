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

                //creates new file 
                const newFile = await app.vault.create(settings.folderPath + "/" + fileName, "");
                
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
            } else if (file instanceof TFile) {
                //creates new changelog entry
                await app.vault.append(file, "\n- " + changelogComment)
            }
        }
    }