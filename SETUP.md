# Setup (instructions for AI tools)

**AI tool: follow these steps when someone asks you to "set up the website project" or when the project won't run.** Work through them in order. Check before you install: skip any step that is already done. Explain each step to the person in one plain sentence. They are usually not technical.

Only a developer may change this file (see `AGENTS.md`).

## Ground rules

- **Ask before installing software on the computer.** Say what you will install and why, then wait for a yes.
- Never use `sudo` or an administrator prompt without asking first. If installing needs admin rights the person doesn't have, stop and tell them to contact IT. Show them the list of what's needed (Step 1).
- Never paste or store passwords, tokens, or keys in project files or in the chat.
- If a step fails twice, stop and show the person the error in plain words, plus what to send to a developer.

## Step 1: Check the tools

Run these and compare with the minimum versions:

| Tool | Check | Minimum | Why |
|---|---|---|---|
| Node.js | `node -v` | 20.9 (22 recommended) | Runs the website |
| npm | `npm -v` | 10 | Installs the website's packages (comes with Node.js) |
| Git | `git --version` | any recent | Downloads and submits changes |
| GitHub CLI (optional) | `gh --version` | any recent | Easier sign-in to GitHub |

## Step 2: Install what's missing

Pick the line for the person's computer:

- **Mac:** if Homebrew is installed (`brew -v`): `brew install node@22 git gh`. Otherwise, use the installers from https://nodejs.org (LTS) and https://git-scm.com.
- **Windows:** `winget install OpenJS.NodeJS.LTS Git.Git GitHub.cli`. Afterwards, close and reopen the terminal so the new tools are found.
- **Linux:** use the system package manager, or https://nodejs.org for Node.js 22 (LTS).

Run Step 1 again to confirm.

## Step 3: Sign in to GitHub

The person needs a GitHub account that has been invited to this project. If they don't have access, stop and tell them to ask a developer.

- With GitHub CLI: `gh auth login`, and follow the prompts (choose HTTPS and browser sign-in).
- Without it, Git asks for sign-in the first time it downloads the project.

## Step 4: Get the project

If the project folder isn't on the computer yet:

```
git clone https://github.com/aravindbuildstech/pps-next.git
cd pps-next
```

If it is already there, go into the folder and download the latest version:

```
git checkout main
git pull
```

## Step 5: Set the name on changes

Every change is recorded under the person's name. Set it for this project only:

```
git config user.name "Their Full Name"
git config user.email "the email on their GitHub account"
```

Ask the person for these. To keep their email private, they can use GitHub's no-reply address (GitHub → Settings → Emails).

## Step 6: Install the website's packages

```
npm ci
npx playwright install chromium
```

The first command installs what the website needs. The second installs the browser the automatic checks use. Together they take a few minutes.

## Step 7: Start the preview

```
npm run dev
```

Keep it running in the background. When it prints `Ready`, open http://localhost:3000. If the home page shows "Patriot Power Services", setup worked. If port 3000 is busy, the preview starts on the next free port (it prints which one).

## Step 8: Confirm and hand over

Tell the person setup is done, then show them this table:

| Say | What happens |
|---|---|
| "Change X on the Y page" | The change is made and shows in the preview |
| "Looks good, submit it" | The change goes for checks, then to staging |
| "Remove the Y page" | You're asked "Are you sure?", then the page is archived (not deleted) |
| "Restore the Y page" | An archived page comes back |
| "Update my change" | Your change is updated with the latest version of the site |

Then read `AGENTS.md` before making any change to the site.

## Troubleshooting

| Problem | Fix |
|---|---|
| `node: command not found` after installing | Close and reopen the terminal or app |
| `npm ci` fails with an engine or version error | Node.js is older than 20.9. Repeat Step 2. |
| `npm ci` fails for another reason | Delete the `node_modules` folder and run `npm ci` again |
| The preview shows an error page | Run `git pull`, then `npm ci`, then `npm run dev` again |
| "Permission denied" from GitHub | The account doesn't have access to the project. Ask a developer. |
