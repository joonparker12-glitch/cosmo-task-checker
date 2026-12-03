# Cosmo Task Checker

One page where Cosmobotics members see their tasks, send progress photos, request a check and log hours.

## Connect the backend (captain, once)
1. At script.google.com create a project and paste in `apps-script/Code.gs`.
2. Save.
3. Run `setup` and approve the permissions (Sheets, Drive, send email). It makes a random team code and emails it to you (also under Project Settings > Script properties).
4. Deploy > New deployment > Web app. Execute as **Me**, access **Anyone**.
5. Paste the `/exec` URL into `config.js`.

## Publish (GitHub Pages)
Upload these files to a repository, then Settings > Pages > Deploy from branch `main`, folder `/`.

## Where things go
- Submissions and check requests: the "Cosmo Task Checker submissions" sheet. Photos: the private Drive folder "Cosmo task photos".
- Availability: the "Availability" tab of the same sheet; the newest answer per name and date counts. Every day is listed by week up to `LAST_DATE` in `config.js`.
- Hours: emailed to the captain in the format the hours log imports into "Waiting for approval".
- Task list: edit `tasks.js`.

The page and task list (first names included) are public. Never commit the team code.
