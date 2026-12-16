<div align="center">

<img src="./public/logo.svg" width="64" height="64" alt="">

# Awesome Prompts

![Awesome Prompts](./images/market.png)

[![GitHub stars](https://img.shields.io/github/stars/shalom-lab/awesome-prompt?style=flat-square)](https://github.com/shalom-lab/awesome-prompt/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/shalom-lab/awesome-prompt?style=flat-square)](https://github.com/shalom-lab/awesome-prompt/network)
[![GitHub issues](https://img.shields.io/github/issues/shalom-lab/awesome-prompt?style=flat-square)](https://github.com/shalom-lab/awesome-prompt/issues)
[![GitHub license](https://img.shields.io/github/license/shalom-lab/awesome-prompt?style=flat-square)](https://github.com/shalom-lab/awesome-prompt/blob/main/LICENSE)
[![Contributors](https://img.shields.io/github/contributors/shalom-lab/awesome-prompt?style=flat-square)](https://github.com/shalom-lab/awesome-prompt/graphs/contributors)

An elegant prompt management and sharing platform to help you better manage and use AI prompts.

[English](./README.md) | [简体中文](./README.zh-CN.md) | [Live Demo](https://shalom-lab.github.io/awesome-prompt/) | [Report Bug](https://github.com/shalom-lab/awesome-prompt/issues) | [Request Feature](https://github.com/shalom-lab/awesome-prompt/issues)

</div>

## 🎯 Overview

Search the public catalog or connect your private GitHub repository to browse prompts synced by Easy Prompt. Only submissions you explicitly publish go to public review. Fork this repository to host your own site on GitHub Pages.

## ✨ Features

- 🎨 **Elegant UI** - Beautiful interface with light/dark theme support
- 🌍 **Internationalization** - Full support for English and Chinese
- 🏷️ **Smart Organization** - Category management and keyword filtering
- 📋 **Efficient Workflow** - One-click copy and export functionality
- 🔍 **Powerful Search** - Find the perfect prompt instantly
- 💾 **Batch Operations** - Export multiple prompts at once
- 🚀 **Modern Tech** - Built with Vue 3 + Vite for excellent performance

## Recommended setup: publish your own fork

1. [Fork awesome-prompt](https://github.com/shalom-lab/awesome-prompt/fork) and keep its name. Use this public repository for the site and its public catalog. Keep personal data in a separate private repository.
2. Enable workflows in **Actions** if prompted. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, select `main` and run it. Find the deployed address in **Settings → Pages**, usually `https://YOUR-USERNAME.github.io/awesome-prompt/`. No custom tokens or secrets are needed for deployment.
4. Your market reads the fork’s `public/awesome_prompts.json`. Edit it or use **Sync fork → Update branch** for upstream updates. Run the workflow again if needed.

Only enter credentials on sites you trust. Keep private tokens out of the fork, build variables, URLs and issues.

## Share the site or a public selection

Use **Share site** to copy the public URL or share via the system share sheet, X or LinkedIn. Select public cards and choose **Share** to link directly to a collection. The URL contains hashes of public prompt text. Changed or removed entries may become unavailable. Private submissions still require review and confirmation on GitHub.

## Bulk actions

![Bulk actions](./images/selection.png)

Check a card to open the bottom action bar. Click the count to review all selections, including hidden results. Switching language keeps your selection.

- **Export** works in both libraries. Private exports include categories, tags and pin states by default.
- **Categorize** assigns one existing or new category to selected private prompts. It replaces the previous category and can also update tags.
- **Share** links to a public selection or groups selected private prompts into one public issue with a shared title, category and keywords. Review and edit each entry before publishing.
- **Delete** requires confirmation and Contents write permission on the private repository. Keep your browsing token read-only and enter a scoped write token just for the deletion. The field clears afterward. Refresh and reselect if the file has changed.

Deleting on the website affects the current remote file only. Git history and local copies remain. Remove matching local prompts on all syncing devices first to prevent re-upload.

## Submit a prompt for review

- In **My prompts**, choose **Share**. Add a title, category and keywords. Remove sensitive content, preview and confirm. This edits a copy.
- Sign in to GitHub. Keep the `[Prompt] ` prefix and click **Create** on the prefilled issue. Copy and paste long bodies manually. **Issues are public immediately**, including during review. The private token is never used for submission. Forks also submit to the [upstream repository](https://github.com/shalom-lab/awesome-prompt/issues) by default.
- Check **My submissions** for status. New submissions receive `pending`. Maintainers review and merge the accepted JSON object (individual array entries for bulk submissions) into `public/awesome_prompts.json` on main before applying `approved`. Apply `rejected` to decline. Either label clears pending and closes the issue. Labels alone do not publish content.
- Enable Issues and Actions on the receiving repository. The review workflow only needs Issues write permission and never executes submitted text.

## Use Easy Prompt with Awesome Prompt

Browse the [public market](https://shalom-lab.github.io/awesome-prompt/) without signing in. Export a selection in full mode and choose **Import → Append** in [Easy Prompt](https://github.com/shalom-lab/easy-prompt).

### Categories and tags

In the extension, press Space to add a tag. Enter up to three unique tags per prompt. Click × or press Backspace in the empty field to remove one. Saving includes the last tag. Extra tags from the website or imports are preserved.

In **My prompts**, choose **Category & tags**. Enter a category, separate tags with spaces and press Enter to add them. Select several cards and choose **Categorize** to replace only the checked fields. Saving requires Contents write permission for the private repository. Filter by category, tags and pin status together. Pin status is read-only on the web. Change it in Easy Prompt. Public submission tags are entered separately.

The private file and full extension backups use this record format.

```json
[{"text":"Summarize the meeting","pinned":true,"category":"Office","tags":["work","notes"]}]
```

- Only these four fields are used. Older annotations are not migrated. Missing tags default to an empty array.
- The public catalog still supports `prompt/category/keywords`. Extension import maps these to `text/category/tags`. Full export retains category and tags. Simple export keeps only text.
- Sync matches records on text and pin state. Uploads only append new records. Organize existing synced prompts in the web app, then choose **Pull to local** to refresh local categories and tags.

### Connect a private library (BYOK)

1. Create a **private GitHub repository** with any name. Initialize it with a README. Keep tokens out of the repository.
2. [Create a fine-grained token](https://github.com/settings/personal-access-tokens/new) limited to that repository. Grant **Contents → Read and write** for the extension. Use a separate **Contents → Read-only** token for the website.
3. In **Settings → GitHub sync**, enter `owner/repo` or a GitHub repository URL and the extension token. Choose **Pinned** (default), **Unpinned** or **All**. Click **Save & sync** and allow GitHub API access.
4. Open **My prompts** on [Awesome Prompt](https://shalom-lab.github.io/awesome-prompt/), enter the same repository and the read-only token. Refresh to load changes. To restore a selection with categories, tags and pin states, turn off simple mode, export and import the file into the extension.

Sync is off by default. Local edits are saved immediately and batched for background upload after about one second. Automatic sync retries network and temporary server failures after about five minutes. Check status or retry in Settings.

**Incremental sync** appends missing records to `easy-prompts-data/prompts.json` on the default branch (1 MB limit). The filter applies to uploads only. After saving, choose **Pull to local** to append missing records from the whole remote file. Matching records can receive updated categories and tags. Text edits and pin changes keep both versions. Deletions never propagate, so pulling can restore locally deleted prompts.

The extension stores the token locally without additional encryption. Turn off **GitHub sync** in the popup settings to clear it. The website holds credentials in page memory until you disconnect or return to the market. Both clients contact GitHub directly. Turning sync off leaves the snapshot and Git history intact.

## 🖥 Quick Start

### Online Demo

Visit our [Live Demo](https://shalom-lab.github.io/awesome-prompt/) to try it out immediately!

### Local Development

```bash
# Clone the project
git clone https://github.com/shalom-lab/awesome-prompt.git

# Enter the project directory
cd awesome-prompt

# Install dependencies
npm install

# Start development server
npm run dev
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

## 🙏 Acknowledgments

- Thanks to all our amazing contributors
- Special thanks to the [Vue.js](https://vuejs.org/) and [Vite](https://vitejs.dev/) teams
- Thanks to the open source community

---

<div align="center">

If this project helps you, please consider giving it a ⭐️

</div> 