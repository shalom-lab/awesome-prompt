# Awesome Prompts

<div align="center">

<img src="./public/logo.svg" alt="Awesome Prompts" width="112" />

**发现好用的提示词，收藏到自己的 GitHub 私有库。**

[![Pages](https://img.shields.io/github/actions/workflow/status/shalom-lab/awesome-prompt/deploy.yml?label=Pages&style=flat-square)](https://github.com/shalom-lab/awesome-prompt/actions/workflows/deploy.yml)
[![Languages](https://img.shields.io/badge/i18n-11_languages-305bc9?style=flat-square)](./src/locales)
[![MIT](https://img.shields.io/badge/license-MIT-168461?style=flat-square)](./LICENSE)

[**打开网站**](https://shalom-lab.github.io/awesome-prompt/) · [连接私有库](#byok) · [Easy Prompt](https://github.com/shalom-lab/easy-prompt) · [English](./README.md)

![Awesome Prompts](./images/market.png)

[移动端](./images/mobile-market.png) · [深色模式](./images/dark-market.png)

</div>

## 🚀 先试一条提示词

1. 打开[精选提示词](https://shalom-lab.github.io/awesome-prompt/)，无需登录。分类栏右侧可切换网格或列表，浏览器会记住选择。
2. 搜索正文，或点分类和标签筛选。点击卡片正文即可复制全文。
3. 勾选一条或多条，点击 **添加到我的库**。确认私有仓库，使用有 Contents 写权限的 Token。弹窗中新填的凭据仅本次使用。正文相同会跳过，保留已有设置。新副本默认未钉住、未收藏。在「我的提示词」里可以收藏、改分类和标签。

想在其他网站快速插入？勾选卡片，点击 **导出**。在 [Easy Prompt](https://github.com/shalom-lab/easy-prompt) 里选择 **Import → Confirm**，钉住提示词后，在网页输入框右键选择 **Insert Prompt**。

**11 种界面语言。** 支持简体中文、繁體中文、英语、日语、韩语、法语、德语、西班牙语、葡萄牙语、俄语和意大利语。首次访问会匹配浏览器语言并保存到本机。手动切换后，下次沿用你的选择。

<a name="byok"></a>

## 🔑 连接自己的私有库（可选）

1. 在 GitHub 新建一个**私有仓库**，名称自定，建议勾选创建 README。不要把凭据写进仓库。
2. [创建细粒度 Token](https://github.com/settings/personal-access-tokens/new)，只授权该数据仓库。插件需要 **Contents → Read and write**，建议给网页单独创建 **Contents → Read-only** 的 Token。
3. 打开插件 **Settings → GitHub sync**，输入 `owner/repo` 或 GitHub 仓库链接和插件 Token。选择 **Pinned**（默认，仅钉住）、**Unpinned**（仅未钉住）或 **All**（全部），点击 **Save & sync**，允许访问 GitHub API。
4. 点击顶部分享按钮右侧的 **设置** 齿轮，输入相同仓库和网页专用 Token，点击 **保存并连接**。仓库地址格式正确时，点击输入框右侧的 GitHub 图标可在新标签页打开该仓库。日常浏览用只读权限，修改分类、标签、收藏或删除时可临时填写写入 Token。

> [!IMPORTANT]
> 凭据以明文保存在浏览器本地，刷新、关闭页面或切换到精选提示词都不会清除。同一来源下其他路径的脚本也可读取，包括同域的其他 Pages 项目。请使用可信的独立域名和最小权限。切勿将 Token 放进链接、仓库、构建变量或 Issue。

<details>
<summary>进阶 · 提前注入 BYOK 凭据与清除方法</summary>

**可以在设置里填写，也可以事先写入 localStorage。页面启动会自动读取。** 打开「我的提示词」就会连接，无需再次填写。插件不会将自己的 Token 自动传到网页。

| 键名 | 值 |
| --- | --- |
| `gh-awesome-repo` | 完整仓库名，如 `your-name/prompt-library` |
| `gh-awesome-token` | 只授权该私有仓库的 GitHub 细粒度 Token |

在你信任的 Awesome Prompts 站点打开开发者工具，在控制台执行下方代码。弹框内的输入会显示明文，请避免在投屏时操作。

```js
const repo = prompt("Private GitHub repository (owner/name)")
const token = prompt("Fine-grained GitHub token")
if (repo?.trim() && token?.trim()) {
  localStorage.setItem("gh-awesome-repo", repo.trim())
  localStorage.setItem("gh-awesome-token", token.trim())
  location.reload()
}
```

在 **设置 → 清除凭据** 二次确认后移除这两个键。此操作不会撤销 GitHub Token 或删除远端文件。插件的凭据单独保存在扩展本地，关闭插件同步可清除。出现 401 或 403 时，检查仓库名、Token 有效期和 Contents 权限。

</details>

<details>
<summary>同步规则与私有文件格式</summary>

插件默认仅保存在本地。开启后，本地修改会在后台合并上传，通常约 1 秒后开始。自动同步遇到网络中断或服务端临时错误会在约 5 分钟后重试。可在设置中查看状态或手动重试。

**增量合并**使用默认分支上的单个文件 `easy-prompts-data/prompts.json`（上限 1 MB）。上传追加所选范围内缺少的记录并合并星标变更。保存配置后，点击 **Pull to local** 会拉取全部远端记录，追加本地缺少的记录，并更新匹配记录的分类和标签。修改正文或切换钉住状态会保留新旧版本，删除和缩小同步范围不会清理另一端。再次拉取可能恢复曾在本地删除的记录。

网页和插件导出使用同一种 JSON 数组格式。

```json
[{"text":"整理会议记录","pinned":true,"category":"办公","tags":["工作","会议纪要"]}]
```

- 星标操作会附加 `favorite` 和 `favoriteUpdatedAt`（毫秒时间戳），同步时以更新时间较新的星标为准。缺失标签时按空列表处理。

- 按正文和钉住状态匹配，使用 **Pull to local** 更新匹配记录的分类、标签和星标。精选提示词与私有库共用 `text`、`category`、`tags`。精选提示词导出时默认未钉住、未收藏。私有库导出保留原有钉住和收藏状态。

</details>

## 🗂️ 整理我的提示词

- **收藏**用于标记常用提示词。**钉住**控制插件的右键菜单，只能在插件里修改。两者可以组合筛选。
- 在「我的提示词」悬停或聚焦条目，点击铅笔图标 **编辑提示词**（触屏直接显示图标），修改正文、分类和标签，点 **保存** 后更新私有仓库中的这条记录。如需公开投稿，请另行点击 **分享**。批量操作时，勾选卡片，点击底部 **加入分类**。每条只有一个分类，勾选的字段会替换原值。
- **导出**保留完整数据。点已选数量可核对所有条目，包括筛选后隐藏的项。

<details>
<summary>查看操作截图、标签输入和删除说明</summary>

![Bulk actions](./images/selection.png)

在插件 **Tags** 输入框按空格生成标签，每条最多输入 3 个，重复标签只计算一次。点击 × 或在空输入框按退格移除。最后一个标签也可直接保存。网页或文件导入的更多标签会保留。

- **删除**：仅限私有库。核对仓库和所选记录后确认。日常浏览建议用只读 Token，删除时可临时填写仅限该私有仓库的 Contents 读写 Token，操作结束后清空。远端文件有更新时请刷新并重新选择。

网页删除只影响远端当前文件。Git 历史和插件本地副本仍保留。若要防止自动同步重新上传，请先在启用同步的插件中移除对应记录，再刷新网页并删除远端记录。

</details>

## 📮 分享与投稿

**分享公开内容**　网站和合集链接都使用当前站点的网址。从自己部署的 Fork 分享，链接就指向自己的站点。用顶部分享按钮发送网站链接，或在精选提示词勾选多条提示词，点 **分享** 生成合集链接。可复制链接或通过系统、X、LinkedIn 转发。提示词更新或移除后，原合集可能缺少对应条目。

**通过 GitHub Issue 投稿**　在「我的提示词」选择一条或多条，点击 **分享**。多条提示词共用一个 Issue 标题，各自保留分类和标签。预览并确认后，在 GitHub 点击 **Create** 提交审核。切换库时会清空选择，两个库不能混选。

> [!WARNING]
> **Issue 提交后立即公开。** 提交前请移除敏感信息。审核通过并合并到精选提示词数据文件后，提示词才会在网站展示。

<details>
<summary>Issue 示例 · 精选提示词的 JSON 格式</summary>

```json
{
  "text": "把会议记录整理为决策、负责人和截止日期。",
  "category": "办公",
  "tags": [
    "会议",
    "待办"
  ]
}
```

精选提示词使用 `text`、`category` 和 `tags`。请勿直接上传私有库备份。

</details>

<details>
<summary>GitHub Issue 投稿与审核流程</summary>

- 在「我的提示词」点击 **分享**，填写标题。点击 × 可单独移除每条提示词的分类或标签。检查正文，删除敏感信息，预览后勾选确认。投稿副本不会修改私有库。
- 登录 GitHub，在预填的 Issue 页面保留 `[Prompt] ` 标题前缀并点击 **Create**。长正文请先复制再粘贴。**提交后即公开**，包括待审核期间。网页不会使用私有库 Token 投稿。Fork 默认也向 [主仓库](https://github.com/shalom-lab/awesome-prompt/issues) 投稿。
- 点击「我的投稿」查看进度。工作流会给新投稿添加 `pending`。维护者审核后，将通过的 JSON 对象（批量投稿需逐条取出数组元素）加入 `public/awesome_prompts.json` 并合并到 main，再打 `approved` 标签。拒绝则打 `rejected`。工作流清除待审标签并关闭 Issue。标签本身不会发布内容。
- 主仓库需要启用 Issues 和 GitHub Actions。工作流仅使用 Issues 写权限，不执行投稿中的代码。

</details>

<a name="deploy"></a>

## 🌐 部署自己的站点

1. [Fork awesome-prompt](https://github.com/shalom-lab/awesome-prompt/fork)，保留仓库名。这个公开仓库只放网页代码和精选提示词数据。私有提示词放到单独创建的私有仓库。
2. 在你的 Fork 中打开 **Actions**，按提示启用工作流。进入 **Settings → Pages → Build and deployment**，将 **Source** 设为 **GitHub Actions**。
3. 在 **Actions → Deploy to GitHub Pages → Run workflow** 选择 `main` 并运行。成功后打开 **Settings → Pages** 显示的地址，通常为 `https://你的用户名.github.io/awesome-prompt/`。无需配置 Token 或 Secrets。
4. 「精选提示词」读取 Fork 内的 `public/awesome_prompts.json`。可以自行编辑，或通过 **Sync fork → Update branch** 同步上游。手动同步后如未重新部署，重新运行上一步工作流即可。

只在你信任的站点输入 Token。不要把私有仓库 Token 写进 Fork、构建变量、网址或 Issue。

<details>
<summary>本地开发与测试（Vue 3 + Vite）</summary>

```bash
# 克隆项目
git clone https://github.com/shalom-lab/awesome-prompt.git

# 进入项目目录
cd awesome-prompt

# 安装依赖
npm ci

# 启动开发服务器
npm run dev

# 测试和生产构建
node --test
npm run build
```

</details>

欢迎[反馈问题](https://github.com/shalom-lab/awesome-prompt/issues)，或提交 PR 改进功能、翻译和文档。

## 📝 开源协议

本项目采用 [MIT 协议](./LICENSE) 开源。

感谢所有贡献者，以及 [Vue](https://vuejs.org/) 和 [Vite](https://vite.dev/) 社区。

---

<div align="center">

**[喜欢这个项目？在 GitHub 上点亮 ⭐](https://github.com/shalom-lab/awesome-prompt)**

</div>
