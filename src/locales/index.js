export const messages = {
  zh: {
    social: {
      site: '分享网站', collection: '分享的提示词', missing: '{count} 条已下架或更新', all: '查看全部',
      link: '复制链接', done: '已复制', system: '系统分享', close: '关闭', error: '请手动复制链接',
      note: '链接仅指向公开市场，不包含私有库内容或 Token。'
    },
    organize: {
      anyPin: '全部状态', edit: '分类与标签', short: '加入分类', category: '分类', tags: '标签', empty: '未分类', keep: '保持各自原值',
      hint: '用空格分隔标签，按回车添加', save: '保存', saving: '保存中…', error: '保存失败，请检查网络和写入权限。',
      batch: '仅修改勾选的字段。所选记录的该字段将统一替换。', saved: '已更新分类与标签', remove: '移除标签'
    },
    batch: {
      selected: '已选 {count} 条', all: '全选当前结果', cancel: '取消选择', export: '导出', share: '分享', delete: '删除',
      confirm: '从私有仓库删除 {count} 条提示词？', remove: '确认删除', busy: '正在删除…',
      note: '仅删除远端文件中的以下记录。Git 历史和插件本地数据仍会保留，插件再次同步可能重新上传这些记录。',
      write: '需要该私有仓库的 Contents 读写权限。当前 Token 若只读，请填写一次性使用的写入 Token。',
      token: '写入 Token（可选）', conflict: '远端已变更，请关闭并刷新后重新选择。', error: '未能确认删除结果，请刷新并检查网络和写入权限。',
      language: '语言', theme: '切换明暗主题', repository: '私有仓库', review: '查看所选记录'
    },
    share: {
      start: '投稿到公开市场', mine: '我的投稿', edit: '编辑投稿', preview: '确认公开内容',
      title: '投稿标题', category: '分类', keywords: '标签（空格或逗号分隔）', text: '提示词正文',
      hint: '这里只编辑投稿副本。私有仓库地址、Token、私有标签和钉住状态不会附加到投稿。',
      warning: 'GitHub Issue 创建后立即公开，任何人都能看到内容和你的 GitHub 用户名。审核通过并收录后才会出现在市场。',
      consent: '我已检查内容，确认没有敏感信息，并同意公开分享。',
      cancel: '取消', next: '预览投稿', back: '返回编辑', open: '前往 GitHub 创建 Issue ↗',
      final: '确认后将通过链接预填 Issue，内容可能保留在浏览器历史中。请在 GitHub 上点击 Create 完成提交。',
      long: '正文较长，请复制下方投稿内容，再到 GitHub 粘贴到 Issue 正文并点击 Create。',
      copy: '复制投稿内容', copied: '已复制', failed: '请手动复制上方内容', tooLong: '投稿过长，请缩短正文。'
    },
    library: {
      more: '分类', less: '收起', market: '公开市场', mine: '我的提示词', title: '连接 Easy Prompt 私有仓库',
      help: '先在插件设置中开启同步。填写私有仓库和仅限该仓库的 Contents 只读 Token。凭据仅在当前页面使用，切回公开市场即清除。',
      connect: '读取提示词', refresh: '刷新', disconnect: '断开连接',
      pinned: '已钉住', unpinned: '未钉住', error: '读取失败，请检查网络、私有仓库、Token 权限及插件同步状态。'
    },
    header: {
      title: 'Awesome Prompts',
      viewSelected: '已选提示词 ({count})',
      darkMode: '切换暗色模式',
      github: '在 GitHub 上查看',
      easyPrompt: '访问 Easy Prompt'
    },
    search: {
      placeholder: '搜索正文、分类或标签…'
    },
    categories: {
      all: '全部'
    },
    filters: {
      keywords: '标签筛选',
      searchKeywords: '搜索标签...',
      showMore: '显示更多标签'
    },
    prompts: {
      copyHint: '点击复制',
      noResults: '没有找到匹配的提示词'
    },
    modal: {
      title: '已选择的提示词 ({count})',
      noSelected: '暂无已选择的提示词',
      remove: '移除',
      clearAll: '取消选择',
      export: '导出所选',
      simpleMode: '简单模式（仅导出提示词文本）'
    },
    toast: {
      organized: '分类与标签已保存', cleared: '已取消选择', marketError: '市场加载失败，请刷新重试', copied: '提示词已复制',
      copyFailed: '复制失败，请手动复制',
      exported: '已导出 {count} 个提示词',
      exportFailed: '导出失败，请重试'
    }
  },
  en: {
    social: {
      site: 'Share site', collection: 'Shared prompts', missing: '{count} updated or unavailable', all: 'View all',
      link: 'Copy link', done: 'Copied', system: 'Share via…', close: 'Close', error: 'Copy the link manually',
      note: 'This link opens the public catalog. Private prompts and tokens are excluded.'
    },
    organize: {
      anyPin: 'All pin states', edit: 'Category & tags', short: 'Categorize', category: 'Category', tags: 'Tags', empty: 'Uncategorized', keep: 'Keep existing values',
      hint: 'Separate tags with spaces. Enter to add', save: 'Save', saving: 'Saving…', error: 'Could not save. Check connection and write permission.',
      batch: 'Only checked fields will be replaced across the selection.', saved: 'Category and tags updated', remove: 'Remove tag'
    },
    batch: {
      selected: '{count} selected', all: 'Select results', cancel: 'Deselect all', export: 'Export', share: 'Share', delete: 'Delete',
      confirm: 'Delete {count} prompts from the private repository?', remove: 'Confirm deletion', busy: 'Deleting…',
      note: 'Only these remote records will be removed. Git history and local copies remain. The extension may upload them again on the next sync.',
      write: 'Contents write permission is required. If connected read-only, enter a write token for this request.',
      token: 'Write token (optional)', conflict: 'The remote file changed. Close, refresh and reselect.', error: 'Deletion unconfirmed. Refresh and check your connection and write permission.',
      language: 'Language', theme: 'Toggle theme', repository: 'Private repository', review: 'Review selection'
    },
    share: {
      start: 'Submit to market', mine: 'My submissions', edit: 'Edit submission', preview: 'Review public content',
      title: 'Submission title', category: 'Category', keywords: 'Tags (space or comma separated)', text: 'Prompt',
      hint: 'Edit a copy. Your repository, token, private tags and pin status are excluded.',
      warning: 'Your GitHub username and issue will be public immediately, even during review. Only accepted entries added by a maintainer appear in the market.',
      consent: 'I checked for sensitive information and agree to share this publicly.',
      cancel: 'Cancel', next: 'Preview', back: 'Edit', open: 'Create issue on GitHub ↗',
      final: 'The prefilled link may remain in browser history. Click Create on GitHub to submit.',
      long: 'Copy the submission below, paste it into the GitHub issue body and click Create.',
      copy: 'Copy submission', copied: 'Copied', failed: 'Copy the text above manually', tooLong: 'Submission too long. Shorten the prompt.'
    },
    library: {
      more: 'more', less: 'Less', market: 'Marketplace', mine: 'My prompts', title: 'Connect your Easy Prompt repository',
      help: 'Enable sync in the extension first. Use a private repository and a read-only Contents token scoped to it. Switching back to the market clears your credentials from this page.',
      connect: 'Load prompts', refresh: 'Refresh', disconnect: 'Disconnect',
      pinned: 'Pinned', unpinned: 'Unpinned', error: 'Check your connection, private repository, token permissions and extension sync status.'
    },
    header: {
      title: 'Awesome Prompts',
      viewSelected: 'Selected Prompts ({count})',
      darkMode: 'Toggle Dark Mode',
      github: 'View on GitHub',
      easyPrompt: 'Visit Easy Prompt'
    },
    search: {
      placeholder: 'Search prompts, categories or tags…'
    },
    categories: {
      all: 'All'
    },
    filters: {
      keywords: 'Filter by Tags',
      searchKeywords: 'Search tags...',
      showMore: 'Show More Tags'
    },
    prompts: {
      copyHint: 'Click to copy',
      noResults: 'No matching prompts found'
    },
    modal: {
      title: 'Selected Prompts ({count})',
      noSelected: 'No prompts selected',
      remove: 'Remove',
      clearAll: 'Clear All',
      export: 'Export selected',
      simpleMode: 'Simple Mode (Export prompt text only)'
    },
    toast: {
      organized: 'Category and tags saved', cleared: 'Selection cleared', marketError: 'Could not load the market. Refresh to retry.',
      copied: 'Prompt copied to clipboard',
      copyFailed: 'Copy failed, please copy manually',
      exported: 'Exported {count} prompts',
      exportFailed: 'Export failed, please try again'
    }
  }
} 