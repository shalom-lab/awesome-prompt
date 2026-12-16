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

## 🚀 从这里开始

| 想做什么 | 操作 |
| --- | --- |
| 找一条提示词 | 打开公开市场，通过正文、分类或标签搜索。点正文或复制图标即可复制全文。 |
| 在网页输入框复用 | 勾选提示词并完整导出，在 Easy Prompt 中用 **Import → Append** 导入，钉住后在输入框右键选择 **Insert Prompt**。 |
| 管理自己的库 | 先在插件开启 GitHub 同步，再进入 **我的提示词**。可在设置中填写凭据，也可提前注入。 |
| 部署个人站点 | [Fork 后通过 GitHub Pages 部署](#deploy)，公开网站和私有数据分别存放。 |

**收藏与钉住相互独立。** 星标用于标记常用内容，钉住决定插件右键菜单里有哪些提示词。可以只看已收藏的未钉住项。公开市场的星标只保存在当前浏览器，私有库的星标写入自己的仓库。

**11 种界面语言。** 支持简体中文、繁體中文、英语、日语、韩语、法语、德语、西班牙语、葡萄牙语、俄语和意大利语。默认跟随浏览器，手动选择优先。

<a name="byok"></a>

## 🔑 私有库与 BYOK 自动注入

1. 在 GitHub 新建一个**私有仓库**，名称自定，建议勾选创建 README。不要把凭据写进仓库。
2. [创建细粒度 Token](https://github.com/settings/personal-access-tokens/new)，只授权该数据仓库。插件需要 **Contents → Read and write**，建议给网页单独创建 **Contents → Read-only** 的 Token。
3. 打开插件 **Settings → GitHub sync**，输入 `owner/repo` 或 GitHub 仓库链接和插件 Token。选择 **Pinned**（默认，仅钉住）、**Unpinned**（仅未钉住）或 **All**（全部），点击 **Save & sync**，允许访问 GitHub API。
4. 进入 **我的提示词 → 设置**，输入相同仓库和网页专用 Token，点击 **保存并连接**。日常浏览用只读权限，修改分类、标签、收藏或删除时可临时填写写入 Token。

### 提前注入 localStorage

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

> [!IMPORTANT]
> 凭据以明文保存在浏览器本地，刷新、关闭页面或切换到市场都不会清除。同一来源下其他路径的脚本也可读取，包括同域的其他 Pages 项目。请使用可信的独立域名和最小权限。切勿将 Token 放进链接、仓库、构建变量或 Issue。

在 **我的提示词 → 设置 → 清除凭据** 二次确认后移除这两个键。此操作不会撤销 GitHub Token 或删除远端文件。插件的凭据单独保存在扩展本地，关闭插件同步可清除。出现 401 或 403 时，检查仓库名、Token 有效期和 Contents 权限。

### 同步规则

插件默认仅保存在本地。开启后，本地修改会在后台合并上传，通常约 1 秒后开始。自动同步遇到网络中断或服务端临时错误会在约 5 分钟后重试。可在设置中查看状态或手动重试。

**增量合并**使用默认分支上的单个文件 `easy-prompts-data/prompts.json`（上限 1 MB）。上传追加所选范围内缺少的记录并合并星标变更。保存配置后，点击 **Pull to local** 会拉取全部远端记录，追加本地缺少的记录，并更新匹配记录的分类和标签。修改正文或切换钉住状态会保留新旧版本，删除和缩小同步范围不会清理另一端。再次拉取可能恢复曾在本地删除的记录。

## 🏷️ 分类和标签

在插件 **Tags** 输入框按空格生成标签，每条最多输入 3 个，重复标签只计算一次。点击 × 或在空输入框按退格移除。最后一个标签也可直接保存。网页或文件导入的更多标签会保留。

在 Awesome Prompt 的「我的提示词」点击 **分类与标签**。输入分类，标签用空格分隔，按回车添加。多选后点击 **加入分类**，只勾选要统一替换的字段。保存需要私有仓库的 Contents 写权限。分类、标签和钉住状态可以组合筛选。钉住状态在网页上只读，需在 Easy Prompt 插件中修改。投稿时请单独填写要公开的标签。

私有库和插件完整导出使用同一种记录格式。

```json
[{"text":"整理会议记录","pinned":true,"category":"办公","tags":["工作","会议纪要"]}]
```

- 星标操作会附加 `favorite` 和 `favoriteUpdatedAt`（毫秒时间戳），同步时以更新时间较新的星标为准。缺失标签时按空列表处理。

- 按正文和钉住状态匹配，使用 **Pull to local** 更新匹配记录的分类、标签和星标。插件导入公开市场的完整数据时，将 `prompt` 和 `keywords` 映射为 `text` 和 `tags`。简单导出只保留正文。

## 🗂️ 多选操作

![Bulk actions](./images/selection.png)

勾选卡片右上角的方框，页面底部会出现操作栏。点击已选数量可检查完整列表，包括筛选后暂时隐藏的记录。切换语言会保留选择。

- **导出**：两个库都支持。私有库默认保留正文、分类、标签和钉住状态。
- **加入分类**：在私有库选择已有分类或输入新分类，可以同时修改标签。每条提示词只有一个分类，保存后替换旧分类。
- **分享**：公开市场生成合集链接。私有库支持投稿。多条提示词共用标题、分类和关键词，合并为一个公开 Issue，可在预览前逐条修改正文。
- **删除**：仅限私有库。核对仓库和所选记录后确认。日常浏览建议用只读 Token，删除时可临时填写仅限该私有仓库的 Contents 读写 Token，操作结束后清空。远端文件有更新时请刷新并重新选择。

网页删除只影响远端当前文件。Git 历史和插件本地副本仍保留。若要防止自动同步重新上传，请先在启用同步的插件中移除对应记录，再刷新网页并删除远端记录。

## 🔗 分享网站和公开合集

点击「分享网站」可以复制站点地址，或通过系统分享、X、LinkedIn 分享。在公开市场勾选提示词后点击「分享」，接收者将直接看到这组公开内容。链接仅记录公开正文的摘要值，内容更新后旧链接会提示部分条目不可用。私有库中的分享仍需预览、确认并手动提交 GitHub Issue。

## 📮 投稿与人工审核

- 在「我的提示词」点击 **分享**，填写标题、分类和关键词。检查正文，删除敏感信息，预览后勾选确认。投稿副本不会修改私有库。
- 登录 GitHub，在预填的 Issue 页面保留 `[Prompt] ` 标题前缀并点击 **Create**。长正文请先复制再粘贴。**提交后即公开**，包括待审核期间。网页不会使用私有库 Token 投稿。Fork 默认也向 [主仓库](https://github.com/shalom-lab/awesome-prompt/issues) 投稿。
- 点击「我的投稿」查看进度。工作流会给新投稿添加 `pending`。维护者审核后，将通过的 JSON 对象（批量投稿需逐条取出数组元素）加入 `public/awesome_prompts.json` 并合并到 main，再打 `approved` 标签。拒绝则打 `rejected`。工作流清除待审标签并关闭 Issue。标签本身不会发布内容。
- 主仓库需要启用 Issues 和 GitHub Actions。工作流仅使用 Issues 写权限，不执行投稿中的代码。

<a name="deploy"></a>

## 🌐 推荐用法：Fork 并部署自己的站点

1. [Fork awesome-prompt](https://github.com/shalom-lab/awesome-prompt/fork)，保留仓库名。这个公开仓库只放网页代码和公开市场数据。私有提示词放到下方单独创建的私有仓库。
2. 在你的 Fork 中打开 **Actions**，按提示启用工作流。进入 **Settings → Pages → Build and deployment**，将 **Source** 设为 **GitHub Actions**。
3. 在 **Actions → Deploy to GitHub Pages → Run workflow** 选择 `main` 并运行。成功后打开 **Settings → Pages** 显示的地址，通常为 `https://你的用户名.github.io/awesome-prompt/`。无需配置 Token 或 Secrets。
4. 市场读取 Fork 内的 `public/awesome_prompts.json`。可以自行编辑，或通过 **Sync fork → Update branch** 同步上游。手动同步后如未重新部署，重新运行上一步工作流即可。

只在你信任的站点输入 Token。不要把私有仓库 Token 写进 Fork、构建变量、网址或 Issue。

## 🛠️ 本地开发

```bash
# 克隆项目
git clone https://github.com/shalom-lab/awesome-prompt.git

# 进入项目目录
cd awesome-prompt

# 安装依赖
npm ci

# 启动开发服务器
npm run dev

# Tests and production build
node --test
npm run build
```

## 🛠️ 技术栈

- **前端框架:** Vue 3
- **构建工具:** Vite
- **状态管理:** Vue Composition API
- **样式方案:** CSS Variables
- **自动化部署:** GitHub Actions
- **托管平台:** GitHub Pages

## 🤝 参与贡献

我们欢迎所有形式的贡献！以下是参与方式：

### 添加新的提示词

1. 在 `public/awesome_prompts.json` 中添加你的提示词
2. 每个提示词需要包含：
   ```json
   {
     "prompt": "你的提示词内容",
     "category": "类别名称",
     "keywords": ["关键词1", "关键词2", "关键词3"]
   }
   ```
3. 提交 Pull Request

### 其他贡献方式

- 提交 Issue 报告问题
- 提交 PR 解决问题或添加功能
- 完善文档内容

## 📝 开源协议

本项目采用 [MIT 协议](./LICENSE) 开源。

感谢所有贡献者，以及 [Vue](https://vuejs.org/) 和 [Vite](https://vite.dev/) 社区。

---

<div align="center">

**[喜欢这个项目？在 GitHub 上点亮 ⭐](https://github.com/shalom-lab/awesome-prompt)**

</div>
