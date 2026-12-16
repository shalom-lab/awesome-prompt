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

## 🚀 Quick start

| Goal | How |
| --- | --- |
| Find a prompt | Search the public catalog by text, category or tag. Click the text or copy icon to copy the full prompt. |
| Insert text on another site | Export the selection in full mode. In Easy Prompt, use **Import → Append**, pin the prompt and right-click an editable field to choose **Insert Prompt**. |
| Manage your library | Enable GitHub sync in the extension. Open **My prompts** and use Settings or pre-inject your credentials. |
| Host your own site | [Deploy a fork to GitHub Pages](#deploy). Keep private data in a separate repository. |

**Favorites and pins are independent.** Star prompts you use often. Pins control the extension’s insertion menu. Combine the favorites filter with either pin state. Public stars stay in this browser. Private stars are saved in your repository.

**11 interface languages.** Browser preferences select Simplified or Traditional Chinese, English, Japanese, Korean, French, German, Spanish, Portuguese, Russian or Italian. Your manual selection takes priority.

<a name="byok"></a>

## 🔑 GitHub BYOK and automatic credential loading

1. Create a **private GitHub repository** with any name. Initialize it with a README. Keep tokens out of the repository.
2. [Create a fine-grained token](https://github.com/settings/personal-access-tokens/new) limited to that repository. Grant **Contents → Read and write** for the extension. Use a separate **Contents → Read-only** token for the website.
3. In **Settings → GitHub sync**, enter `owner/repo` or a GitHub repository URL and the extension token. Choose **Pinned** (default), **Unpinned** or **All**. Click **Save & sync** and allow GitHub API access.
4. Open **My prompts → Settings**, enter the same repository and your website token, then select **Save and connect**. Browse with read-only access. Supply a temporary write token when changing categories, tags, favorites or deleting entries.

### Pre-inject credentials into localStorage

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

> [!IMPORTANT]
> Credentials persist in plain text across reloads, browser restarts and visits to the catalog. Scripts on the same origin can read them, including other Pages projects under the same domain. Use a trusted, dedicated origin and minimal permissions. Never put tokens in URLs, repositories, build variables or issues.

Choose **My prompts → Settings → Clear credentials** and confirm to remove both keys. This leaves the GitHub token and remote files intact. The extension stores its own credentials locally. Disable extension sync to clear them. For 401 or 403 errors check the repository name, token expiration and Contents permissions.

### Sync behavior

Sync is off by default. Local edits are saved immediately and batched for background upload after about one second. Automatic sync retries network and temporary server failures after about five minutes. Check status or retry in Settings.

**Incremental sync** merges favorite changes and appends missing records to `easy-prompts-data/prompts.json` on the default branch (1 MB limit). The filter applies to uploads only. After saving, choose **Pull to local** to append missing records from the whole remote file. Matching records can receive updated categories and tags. Text edits and pin changes keep both versions. Deletions never propagate, so pulling can restore locally deleted prompts.

## 🏷️ Categories and tags

In the extension, press Space to add a tag. Enter up to three unique tags per prompt. Click × or press Backspace in the empty field to remove one. Saving includes the last tag. Extra tags from the website or imports are preserved.

In **My prompts**, choose **Category & tags**. Enter a category, separate tags with spaces and press Enter to add them. Select several cards and choose **Categorize** to replace only the checked fields. Saving requires Contents write permission for the private repository. Filter by category, tags and pin status together. Pin status is read-only on the web. Change it in Easy Prompt. Public submission tags are entered separately.

The private file and full extension backups use this record format.

```json
[{"text":"Summarize the meeting","pinned":true,"category":"Office","tags":["work","notes"]}]
```

- Starring or unstarring adds `favorite` and `favoriteUpdatedAt` (milliseconds). The latest star change wins on sync. Missing tags default to an empty array.

- Match on exact text and pin state. Use **Pull to local** to refresh tags, categories and stars on matching entries. Full imports map the public catalog’s `prompt` and `keywords` to `text` and `tags`. Simple export keeps only text.

## 🗂️ Bulk actions

![Bulk actions](./images/selection.png)

Check a card to open the bottom action bar. Click the count to review all selections, including hidden results. Switching language keeps your selection.

- **Export** works in both libraries. Private exports include categories, tags and pin states by default.
- **Categorize** assigns one existing or new category to selected private prompts. It replaces the previous category and can also update tags.
- **Share** links to a public selection or groups selected private prompts into one public issue with a shared title, category and keywords. Review and edit each entry before publishing.
- **Delete** requires confirmation and Contents write permission on the private repository. Keep your browsing token read-only and enter a scoped write token just for the deletion. The field clears afterward. Refresh and reselect if the file has changed.

Deleting on the website affects the current remote file only. Git history and local copies remain. Remove matching local prompts on all syncing devices first to prevent re-upload.

## 🔗 Share the site or a public selection

Use **Share site** to copy the public URL or share via the system share sheet, X or LinkedIn. Select public cards and choose **Share** to link directly to a collection. The URL contains hashes of public prompt text. Changed or removed entries may become unavailable. Private submissions still require review and confirmation on GitHub.

## 📮 Submit a prompt for review

- In **My prompts**, choose **Share**. Add a title, category and keywords. Remove sensitive content, preview and confirm. This edits a copy.
- Sign in to GitHub. Keep the `[Prompt] ` prefix and click **Create** on the prefilled issue. Copy and paste long bodies manually. **Issues are public immediately**, including during review. The private token is never used for submission. Forks also submit to the [upstream repository](https://github.com/shalom-lab/awesome-prompt/issues) by default.
- Check **My submissions** for status. New submissions receive `pending`. Maintainers review and merge the accepted JSON object (individual array entries for bulk submissions) into `public/awesome_prompts.json` on main before applying `approved`. Apply `rejected` to decline. Either label clears pending and closes the issue. Labels alone do not publish content.
- Enable Issues and Actions on the receiving repository. The review workflow only needs Issues write permission and never executes submitted text.

<a name="deploy"></a>

## 🌐 Recommended setup: publish your own fork

1. [Fork awesome-prompt](https://github.com/shalom-lab/awesome-prompt/fork) and keep its name. Use this public repository for the site and its public catalog. Keep personal data in a separate private repository.
2. Enable workflows in **Actions** if prompted. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, select `main` and run it. Find the deployed address in **Settings → Pages**, usually `https://YOUR-USERNAME.github.io/awesome-prompt/`. No custom tokens or secrets are needed for deployment.
4. Your market reads the fork’s `public/awesome_prompts.json`. Edit it or use **Sync fork → Update branch** for upstream updates. Run the workflow again if needed.

Only enter credentials on sites you trust. Keep private tokens out of the fork, build variables, URLs and issues.

## 🛠️ Local Development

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

## 🛠️ Tech Stack

- **Frontend Framework:** Vue 3
- **Build Tool:** Vite
- **State Management:** Vue Composition API
- **Styling:** CSS Variables
- **CI/CD:** GitHub Actions
- **Hosting:** GitHub Pages

## 🤝 Contributing

We welcome all contributions! Here's how you can help:

### Adding New Prompts

1. Add your prompts to `public/awesome_prompts.json`
2. Each prompt should include:
   ```json
   {
     "prompt": "Your prompt text here",
     "category": "Category Name",
     "keywords": ["keyword1", "keyword2", "keyword3"]
   }
   ```
3. Submit a Pull Request

### Other Contributions

- Report bugs by creating issues
- Submit PRs to help solve issues or add features
- Improve documentation

## 📝 License

This project is licensed under the [MIT License](./LICENSE).

Thanks to our contributors and the [Vue](https://vuejs.org/) and [Vite](https://vite.dev/) communities.

---

<div align="center">

**[Star Awesome Prompts on GitHub ⭐](https://github.com/shalom-lab/awesome-prompt)**

</div>
