# Awesome Prompts

<div align="center">

<img src="./public/logo.svg" alt="Awesome Prompts" width="112" />

**Find useful prompts and keep your favorites in your own GitHub library.**

[![Pages](https://img.shields.io/github/actions/workflow/status/shalom-lab/awesome-prompt/deploy.yml?label=Pages&style=flat-square)](https://github.com/shalom-lab/awesome-prompt/actions/workflows/deploy.yml)
[![Languages](https://img.shields.io/badge/i18n-11_languages-305bc9?style=flat-square)](./src/locales)
[![MIT](https://img.shields.io/badge/license-MIT-168461?style=flat-square)](./LICENSE)

[**Open site**](https://shalom-lab.github.io/awesome-prompt/) · [Connect GitHub](#byok) · [Easy Prompt](https://github.com/shalom-lab/easy-prompt) · [简体中文](./README.zh-CN.md)

![Awesome Prompts](./images/market.png)

[Mobile](./images/mobile-market.png) · [Dark theme](./images/dark-market.png)

</div>

## 🚀 Try your first prompt

1. Open [Featured Prompts](https://shalom-lab.github.io/awesome-prompt/). No sign-in required. Switch between grid and list beside the category filters. Your browser remembers the view.
2. Search by text, category or tag. Click a card’s text to copy the full prompt.
3. Select one or more prompts and choose **Add to my library**. Confirm your private repository and use a token with Contents write access. The dialog uses new credentials once. Identical text is skipped, preserving your edits. New copies start unpinned and unstarred. Manage stars, categories and tags in **My prompts**.

To reuse prompts on other sites, select cards and **Export**. In [Easy Prompt](https://github.com/shalom-lab/easy-prompt), choose **Import → Confirm**, pin a prompt, then right-click an editable field and choose **Insert Prompt**.

**11 interface languages.** Browser preferences select Simplified or Traditional Chinese, English, Japanese, Korean, French, German, Spanish, Portuguese, Russian or Italian. The site remembers the initial match in localStorage. Changing the language updates this preference.

<a name="byok"></a>

## 🔑 Connect a private library (optional)

1. Create a **private GitHub repository** with any name. Initialize it with a README. Keep tokens out of the repository.
2. [Create a fine-grained token](https://github.com/settings/personal-access-tokens/new) limited to that repository. Grant **Contents → Read and write** for the extension. Use a separate **Contents → Read-only** token for the website.
3. In **Settings → GitHub sync**, enter `owner/repo` or a GitHub repository URL and the extension token. Choose **Pinned** (default), **Unpinned** or **All**. Click **Save & sync** and allow GitHub API access.
4. Open **Settings** using the gear to the right of the share button, enter the same repository and your website token, then select **Save and connect**. The GitHub icon inside the repository field opens the entered repository in a new tab. Browse with read-only access. Supply a temporary write token when changing categories, tags, favorites or deleting entries.

> [!IMPORTANT]
> Credentials persist in plain text across reloads, browser restarts and visits to Featured Prompts. Scripts on the same origin can read them, including other Pages projects under the same domain. Use a trusted, dedicated origin and minimal permissions. Never put tokens in URLs, repositories, build variables or issues.

<details>
<summary>Advanced · Pre-inject and clear BYOK credentials</summary>

**Use Settings or prefill localStorage. The site reads both keys on startup.** Opening **My prompts** then connects automatically. The extension does not send its token to the website.

| Key | Value |
| --- | --- |
| `gh-awesome-repo` | Full repository name, e.g. `your-name/prompt-library` |
| `gh-awesome-token` | Fine-grained GitHub token scoped to that private repository |

Run this in the developer console on the trusted Awesome Prompts site. The input dialogs display plain text, so avoid screen sharing.

```js
const repo = prompt("Private GitHub repository (owner/name)")
const token = prompt("Fine-grained GitHub token")
if (repo?.trim() && token?.trim()) {
  localStorage.setItem("gh-awesome-repo", repo.trim())
  localStorage.setItem("gh-awesome-token", token.trim())
  location.reload()
}
```

Choose **Settings → Clear credentials** and confirm to remove both keys. This leaves the GitHub token and remote files intact. The extension stores its own credentials locally. Disable extension sync to clear them. For 401 or 403 errors check the repository name, token expiration and Contents permissions.

</details>

<details>
<summary>Sync behavior and private file format</summary>

Sync is off by default. Local edits are saved immediately and batched for background upload after about one second. Automatic sync retries network and temporary server failures after about five minutes. Check status or retry in Settings.

**Incremental sync** merges favorite changes and appends missing records to `easy-prompts-data/prompts.json` on the default branch (1 MB limit). The filter applies to uploads only. After saving, choose **Pull to local** to append missing records from the whole remote file. Matching records can receive updated categories and tags. Text edits and pin changes keep both versions. Deletions never propagate, so pulling can restore locally deleted prompts.

The private file and full extension backups use this record format.

```json
[{"text":"Summarize the meeting","pinned":true,"category":"Office","tags":["work","notes"]}]
```

- Starring or unstarring adds `favorite` and `favoriteUpdatedAt` (milliseconds). The latest star change wins on sync. Missing tags default to an empty array.

- Match on exact text and pin state. Use **Pull to local** to refresh tags, categories and stars on matching entries. Featured Prompts and your private library share the same `text`, `category` and `tags` fields. Exports use the Easy Prompt JSON format. Featured prompts start unpinned and unstarred. Private exports preserve existing pin and favorite states.

</details>

## 🗂️ Organize your prompts

- **Favorites** mark prompts you use often. **Pins** control the extension’s insertion menu and can only be changed in Easy Prompt. Combine both filters.
- Hover or focus a private prompt and choose the **Edit prompt** pencil (always visible on touchscreens) to edit its text, category and tags. **Save** updates that record in your private repository. Public submission requires a separate **Share** action. For multiple cards, select **Categorize** in the bottom bar. Each prompt has one category. Checked fields replace previous values.
- **Export** keeps full records. Click the selected count to review all entries, including hidden results.

<details>
<summary>Show bulk actions, tag entry and deletion details</summary>

![Bulk actions](./images/selection.png)

In the extension, press Space to add a tag. Enter up to three unique tags per prompt. Click × or press Backspace in the empty field to remove one. Saving includes the last tag. Extra tags from the website or imports are preserved.

- **Delete** requires confirmation and Contents write permission on the private repository. Keep your browsing token read-only and enter a scoped write token just for the deletion. The field clears afterward. Refresh and reselect if the file has changed.

Deleting on the website affects the current remote file only. Git history and local copies remain. Remove matching local prompts on all syncing devices first to prevent re-upload.

</details>

## 📮 Share or contribute

**Share public prompts.** Site and collection links use the current site’s address. Sharing from a deployed fork links to that fork. Use the header share button for the site, or select public cards and choose **Share** for a collection. Copy the link or use the system share sheet, X or LinkedIn. Changed or removed prompts may disappear from old links.

**Submit via GitHub Issue.** In **My prompts**, select one or more cards, choose **Share**, enter one Issue title, then preview and confirm. Each prompt keeps its own category and tags. Click **Create** on GitHub to submit for review. Switching libraries clears the selection.

> [!WARNING]
> **Issues are public as soon as you submit.** Remove sensitive information first. Entries appear on the site only after review and inclusion in the Featured Prompts data file.

<details>
<summary>Issue example · Featured Prompts format</summary>

```json
{
  "text": "Turn meeting notes into decisions, owners and deadlines.",
  "category": "Productivity",
  "tags": [
    "meetings",
    "tasks"
  ]
}
```

Use `text`, `category` and `tags` for public entries. Do not upload private backups.

</details>

<details>
<summary>GitHub issue submission and review</summary>

- In **My prompts**, choose **Share**. One public Issue contains all selected prompts. Use × to remove sensitive categories or tags from individual prompts. Check the text, preview and confirm. This edits a copy.
- Sign in to GitHub. Keep the `[Prompt] ` prefix and click **Create** on the prefilled issue. Copy and paste long bodies manually. **Issues are public immediately**, including during review. The private token is never used for submission. Forks also submit to the [upstream repository](https://github.com/shalom-lab/awesome-prompt/issues) by default.
- Check **My submissions** for status. New submissions receive `pending`. Maintainers review and merge the accepted JSON object (individual array entries for bulk submissions) into `public/awesome_prompts.json` on main before applying `approved`. Apply `rejected` to decline. Either label clears pending and closes the issue. Labels alone do not publish content.
- Enable Issues and Actions on the receiving repository. The review workflow only needs Issues write permission and never executes submitted text.

</details>

<a name="deploy"></a>

## 🌐 Deploy your own fork

1. [Fork awesome-prompt](https://github.com/shalom-lab/awesome-prompt/fork) and keep its name. Use this public repository for the site and its featured prompts. Keep personal data in a separate private repository.
2. Enable workflows in **Actions** if prompted. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, select `main` and run it. Find the deployed address in **Settings → Pages**, usually `https://YOUR-USERNAME.github.io/awesome-prompt/`. No custom tokens or secrets are needed for deployment.
4. Featured Prompts reads the fork’s `public/awesome_prompts.json`. Edit it or use **Sync fork → Update branch** for upstream updates. Run the workflow again if needed.

Only enter credentials on sites you trust. Keep private tokens out of the fork, build variables, URLs and issues.

<details>
<summary>Local development and tests (Vue 3 + Vite)</summary>

```bash
# Clone the project
git clone https://github.com/shalom-lab/awesome-prompt.git

# Enter the project directory
cd awesome-prompt

# Install dependencies
npm ci

# Start development server
npm run dev

# Tests and production build
node --test
npm run build
```

</details>

[Report an issue](https://github.com/shalom-lab/awesome-prompt/issues) or open a PR to improve features, translations or documentation.

## 📝 License

This project is licensed under the [MIT License](./LICENSE).

Thanks to our contributors and the [Vue](https://vuejs.org/) and [Vite](https://vite.dev/) communities.

---

<div align="center">

**[Star Awesome Prompts on GitHub ⭐](https://github.com/shalom-lab/awesome-prompt)**

</div>
