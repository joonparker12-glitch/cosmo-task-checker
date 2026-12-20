# Cosmo Task Checker

One page where Cosmobotics members see their tasks, send progress photos, request a check and log hours.

## Connect the backend (captain, once)
1. At script.google.com create a project and paste in `apps-script/Code.gs`.
2. Save.
3. Run `setup` and approve the permissions (Sheets, Drive, send email). It makes a random team code and emails it to you (also under Project Settings > Script properties).
4. Deploy > New deployment > Web app. Execute as **Me**, access **Anyone**.
5. Paste the `/exec` URL into `config.js`.

## Publish (Vercel, team password)
The site deploys to Vercel on every push to `main`. `middleware.js` puts a team password in front of every page.
1. Vercel > this project > Settings > Environment Variables: add `SITE_PASSWORD` (Production). Redeploy. Until it's set, the site shows "Locked".
2. Changing the password logs everyone out.
3. Turn off GitHub Pages (Settings > Pages > Source: None), or that copy stays public without a password. The repository itself is public too; make it private to hide `tasks.js`.

## Hand-outs: captain -> leads -> members
- `team.js` lists each lead, their area, who checks them (`boss`) and their crew. Keep `CREWS` in `apps-script/Code.gs` the same.
- `portfolio.js` holds the portfolio tasks (P01-P33). Each starts with its lead; the lead hands it to a crew member on the **Leads** tab.
- Hand-outs are saved in the "Delegations" tab of the submissions sheet. After updating `Code.gs`, redeploy it: Deploy > Manage deployments > Edit > Version: New version (the URL stays the same).

## Where things go
- Submissions and check requests: the "Cosmo Task Checker submissions" sheet. Photos: the private Drive folder "Cosmo task photos".
- Availability: the "Availability" tab of the same sheet; the newest answer per name and date counts. Every day is listed by week up to `LAST_DATE` in `config.js`.
- Hours: emailed to the captain in the format the hours log imports into "Waiting for approval".
- Task list: edit `tasks.js`. Guidelines ("done when" and proof for each task, rules per sub-team): edit `guides.js`.
- Outreach by award and Flex Crew roles: edit `outreach.js`. A role claim arrives as a check request named "Open role claim".
- Reminders and "Check requested" marks are kept in each member's own browser; the page cannot read the backend.

Never commit the team code or the site password.
