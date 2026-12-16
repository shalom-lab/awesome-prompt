<template>
  <div class="app-container" :class="{ 'dark-mode': darkMode }">
    <header class="header">
      <div class="logo-container">
        <img class="brand" :src="brandUrl" alt="">
        <h1>{{ t('header.title') }}</h1>
      </div>
      <nav class="library-tabs">
        <button :aria-pressed="activeTab === 'featured'" @click="switchTab('featured')">{{ t('library.market') }}</button>
        <button :aria-pressed="personal" @click="switchTab('mine')">{{ t('library.mine') }}</button>
      </nav>
      <div class="actions">
        <div class="github-links">
          <a href="https://github.com/shalom-lab/awesome-prompt" target="_blank" rel="noopener noreferrer" class="github-link" :aria-label="t('header.github')" :title="t('header.github')">
            <svg height="18" width="18" viewBox="0 0 16 16" class="github-icon" aria-hidden="true">
              <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
            </svg>
            <span class="link-text">GitHub</span>
          </a>
          <a href="https://github.com/shalom-lab/easy-prompt" target="_blank" rel="noopener noreferrer" class="github-link secondary" :aria-label="t('header.easyPrompt')" :title="t('header.easyPrompt')">
            <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h5a3 3 0 1 1 6 0h4v5a3 3 0 1 1 0 6v4h-5a3 3 0 1 0-6 0H4v-5a3 3 0 1 0 0-6Z"/>
            </svg>
            <span class="link-text">Easy Prompt</span>
          </a>
        </div>
      <button class="share-site icon-btn" :title="t('social.site')" @click="openSocial([])">
        <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/></svg>
        <span>{{ t('social.site') }}</span>
      </button>
        <button class="icon-btn settings-tab" :title="t('library.settings')" :aria-label="t('library.settings')"
          :aria-pressed="activeTab === 'settings'" @click="switchTab('settings')">
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 4.4 10.2 2h3.6l.7 2.4 2.1 1.2 2.5-.6 1.8 3.1-1.7 1.9v4l1.7 1.9-1.8 3.1-2.5-.6-2.1 1.2-.7 2.4h-3.6l-.7-2.4-2.1-1.2-2.5.6-1.8-3.1L4.8 14v-4L3.1 8.1 4.9 5l2.5.6Z"/>
            <circle cx="12" cy="12" r="3.3"/>
          </svg>
        </button>
        <button @click="toggleDarkMode" class="icon-btn" :title="t('batch.theme')" :aria-label="t('batch.theme')">
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g v-if="darkMode"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
            <path v-else d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>
          </svg>
        </button>
        <div class="language-select-container">
          <span class="locale-code" aria-hidden="true">{{ currentLang === 'zh-Hant' ? '繁中' : currentLang === 'zh' ? '简中' : currentLang.toUpperCase() }}</span>
          <select v-model="currentLang" class="language-select" :aria-label="t('batch.language')">
            <option v-for="(language, code) in languages" :key="code" :value="code">{{ language }}</option>
          </select>
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>
    </header>
    <SocialDialog v-if="social" :url="social.url" :count="social.count" :labels="messages[currentLang].social" @close="social = null" />
    <section v-if="activeTab === 'featured' && collection" class="collection">
      <strong>{{ t('social.collection') }} · {{ collection.length }}</strong>
      <span v-if="missingCount">{{ t('social.missing').replace('{count}', missingCount) }}</span>
      <button @click="clearCollection">{{ t('social.all') }}</button>
    </section>
    <ShareDialog v-if="sharing !== null" :records="sharing" :labels="messages[currentLang].share"
      :remove-label="t('modal.remove')" @close="sharing = null" />
    <section v-if="activeTab === 'settings'" class="connection login">
      <form autocomplete="off" @submit.prevent="connect(true)">
        <div class="lock"><svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 1 1 10 0v3m-5 5v2"/></svg></div>
        <h2>{{ t('library.settings') }} · GitHub</h2>
        <div class="credential-state">
          <span>{{ savedPair ? t('library.saved') : t('library.unset') }}</span>
          <button v-if="hasStorage" type="button" class="forget" @click="clearCredentials">{{ t('library.clear') }}</button>
        </div>
        <p>{{ t('library.help') }}</p>
        <label>{{ t('batch.repository') }}
        <input v-model.trim="repo" required :disabled="busy" placeholder="owner/repo" :aria-label="t('batch.repository')">
        </label>
        <label>{{ t('library.token') }}
        <input v-model.trim="draftToken" type="password" :required="!canReuse" :disabled="busy" autocomplete="new-password" :placeholder="canReuse ? t('library.keep') : t('library.token')" :aria-label="t('library.token')">
        </label>
        <button class="connect-button" :disabled="busy" :aria-busy="busy">
          <span v-if="busy" class="connect-spinner" aria-hidden="true"></span>
          <span aria-live="polite">{{ t(busy ? 'library.connecting' : 'library.connect') }}</span>
        </button>
      </form>
      <p v-if="failure" role="alert">{{ failure }}</p>
    </section>
    <div v-else-if="personal && !snapshot" class="loading-library" role="status">
      <span class="connect-spinner" aria-hidden="true"></span>{{ t('library.connecting') }}
    </div>
    <template v-else>
    <section class="discovery" :class="{ compact: personal }">
      <LibraryArt v-if="!personal" />
      <h2 v-if="!personal">{{ t('library.heading') }}</h2>
      <div class="search-container">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <span>{{ filteredPrompts.length }} / {{ prompts.length }}</span>
        <input type="search" :aria-label="t('search.placeholder')" v-model="searchQuery" :placeholder="t('search.placeholder')" class="search-input" />
      </div>
      <div v-if="personal" class="library-tools">
        <a href="https://github.com/shalom-lab/awesome-prompt/issues?q=is%3Aissue%20author%3A%40me%20%22%5BPrompt%5D%22%20in%3Atitle"
          target="_blank" rel="noopener noreferrer">{{ t('share.mine') }} ↗</a>
        <button :disabled="busy" :aria-label="t('library.refresh')" :title="t('library.refresh')" @click="connect(false)">
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6"/></svg>
        </button>
      </div>
    </section>
    <p v-if="personal && failure" class="library-error" role="alert">{{ failure }}</p>

    <div class="browse-bar">
      <div class="category-tabs">
        <select v-if="personal" v-model="pinScope" class="pin-scope" :aria-label="t('organize.anyPin')">
          <option value="all">{{ t('organize.anyPin') }}</option>
          <option value="pinned">{{ t('library.pinned') }}</option>
          <option value="unpinned">{{ t('library.unpinned') }}</option>
        </select>
        <button class="tab-btn tab-btn-all" :class="{ active: selectedCategories.length === 0 }"
          @click="selectedCategories = []">
          {{ t('categories.all') }}
        </button>
        <button v-if="personal" class="tab-btn favorites-filter" :aria-pressed="favoritesOnly" @click="favoritesOnly = !favoritesOnly">
          <StarIcon /> {{ t('stars.label') }} <span>{{ favoriteCount }}</span>
        </button>
        <button v-for="category in visibleCategories" :key="category" class="tab-btn mapped" :style="categoryColor(category)" :class="{
          active: selectedCategories.includes(category)
        }" @click="toggleCategory(category)">
          {{ category || t('organize.empty') }}
          <span class="tab-count">{{ getCategoryCount(category) }}</span>
        </button>
        <button v-if="expanded || uniqueCategories.length > visibleCategories.length" class="tab-btn more" @click="expanded = !expanded" :aria-expanded="expanded">
          {{ expanded ? t('library.less') : '+' + (uniqueCategories.length - visibleCategories.length) + ' ' + t('library.more') }}
        </button>
      </div>
      <div class="view-switch">
        <button v-for="mode in ['grid', 'list']" :key="mode" :aria-pressed="layout === mode"
          :title="t('library.' + mode)" :aria-label="t('library.' + mode)" @click="layout = mode">
          <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="mode === 'grid'" d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>
            <path v-else d="M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="main-content" :class="{ personal: personal && !uniqueTags.length }">
      <aside v-if="!personal || uniqueTags.length" class="filters">
        <button class="mobile-filter" @click="showFilters = !showFilters" :aria-expanded="showFilters">
          {{ t('filters.tags') }} · {{ selectedTags.length }} <span>{{ showFilters ? '−' : '+' }}</span>
        </button>
        <div class="filter-section" :class="{ collapsed: !showFilters }">
          <h3><svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8v6l-4 2v-8Z"/></svg>{{ t('filters.tags') }}</h3>
          <button class="reset-tags" v-if="selectedTags.length" @click="selectedTags = []">{{ t('batch.cancel') }} ({{ selectedTags.length }})</button>
          <div class="keyword-search">
            <input type="text" v-model="tagFilter" :placeholder="t('filters.searchTags')"
              class="keyword-search-input" />
          </div>
          <div class="keywords">
            <label v-for="keyword in filteredTags" :key="keyword" class="filter-label keyword-label">
              <input type="checkbox" v-model="selectedTags" :value="keyword">
              <span class="checkmark"></span>
              <span class="label-text">{{ keyword }}</span><small>{{ tagCounts.get(keyword) }}</small>
            </label>
          </div>
          <button v-if="filteredUniqueTags.length > 20 && !showAllTags" @click="showAllTags = true"
            class="show-more-btn">
            {{ t('filters.showMore') }}
          </button>
        </div>
      </aside>

      <main class="prompt-list" :class="{ 'list-view': layout === 'list' }">
        <transition-group name="prompt-fade">
          <div v-for="prompt in filteredPrompts" :key="prompt.index" class="prompt-card" :class="{ chosen: isSelected(prompt) }">
            <div class="prompt-header" @click="togglePromptSelection(prompt)">
              <span class="category-tag" :style="categoryColor(prompt.category)">
                {{ prompt.category || t('organize.empty') }}
              </span>
              <div class="row-tools">
                <div v-if="personal && !selectedPrompts.length" class="card-actions">
                  <button :disabled="busy" :aria-label="t('organize.editPrompt')" :title="t('organize.editPrompt')" @click.stop="openEditor([prompt])">
                    <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/></svg>
                  </button>
                  <button :disabled="busy" :aria-label="t('batch.share')" :title="t('batch.share')" @click.stop="openSubmission([prompt])">
                    <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/></svg>
                  </button>
                </div>
                <button class="copy-action" @click.stop="copyPrompt(prompt.text)" :title="t('prompts.copyHint')" :aria-label="t('prompts.copyHint')">
                  <svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></svg>
                </button>
                <button v-if="personal" class="star-action" :disabled="busy" :aria-pressed="isFavorite(prompt)" @click.stop="toggleFavorite(prompt)"
                  :title="t(isFavorite(prompt) ? 'stars.remove' : 'stars.add')" :aria-label="t(isFavorite(prompt) ? 'stars.remove' : 'stars.add')">
                  <StarIcon />
                </button>
                <label class="select-container" @click.stop>
                  <input type="checkbox" :aria-label="prompt.text.slice(0, 60)" :checked="isSelected(prompt)" @change="togglePromptSelection(prompt)" @click.stop>
                  <span class="select-checkmark"></span>
                </label>
              </div>
            </div>
            <PromptText :text="prompt.text" :labels="messages[currentLang].prompts" @copy="copyPrompt(prompt.text)" />
            <div v-if="prompt.tags.length" class="prompt-keywords">
              <button v-for="keyword in prompt.tags" :key="keyword" class="keyword-tag" :aria-pressed="selectedTags.includes(keyword)"
                @click="toggleTag(keyword)">
                {{ keyword }}
              </button>
            </div>
          </div>
        </transition-group>
        <div v-if="filteredPrompts.length === 0" class="no-results">
          <div class="no-results-icon">🔍</div>
          <p>{{ t('prompts.noResults') }}</p>
        </div>
      </main>
    </div>

    </template>
    <div v-if="selectedPrompts.length" class="batch-bar" role="group" :aria-label="t('batch.review')">
      <button class="review" @click="showSelectedPrompts" :title="t('batch.review')">{{ countText('selected') }}</button>
      <button v-if="filteredPrompts.some(p => !isSelected(p))" @click="selectResults">{{ t('batch.all') }}</button>
      <div class="batch-actions">
        <button v-if="!personal" class="primary" @click="openAdd(selectedPrompts)">{{ t('library.add') }}</button>
        <button :class="{ primary: personal }" @click="showSelectedPrompts">{{ t('batch.export') }}</button>
        <button v-if="personal" :disabled="busy" @click="openSubmission(selectedPrompts)">{{ t('batch.share') }}</button>
        <button v-else @click="openSocial(selectedPrompts)">{{ t('batch.share') }}</button>
        <button v-if="personal" :disabled="busy" @click="openEditor(selectedPrompts, true)">{{ t('organize.short') }}</button>
        <button v-if="personal" class="danger" :disabled="busy" @click="confirmDelete">{{ t('batch.delete') }}</button>
      </div>
      <button class="dismiss" @click="clearSelected" :aria-label="t('batch.cancel')" :title="t('batch.cancel')">×</button>
    </div>
    <dialog ref="addDialog" class="delete-dialog organize" @close="writeToken = ''; pendingAdd = []" @cancel="busy && $event.preventDefault()">
      <form @submit.prevent="saveMarket" autocomplete="off">
        <h2>{{ t('library.add') }} · {{ pendingAdd.length }}</h2>
        <label>{{ t('batch.repository') }}
          <input v-model.trim="destination" required placeholder="owner/repo" :disabled="busy">
        </label>
        <label>{{ t('batch.write') }}
          <input type="password" v-model.trim="writeToken" :required="!reuseSaved" autocomplete="new-password"
            :placeholder="reuseSaved ? t('library.keep') : t('library.token')" :disabled="busy">
        </label>
        <p v-if="addError" role="alert">{{ addError }}</p>
        <footer>
          <button type="button" @click="addDialog.close()" :disabled="busy">{{ t('share.cancel') }}</button>
          <button class="primary" :disabled="busy">{{ t(busy ? 'organize.saving' : 'library.add') }}</button>
        </footer>
      </form>
    </dialog>
    <dialog ref="starDialog" class="delete-dialog organize" @close="writeToken = ''" @cancel="busy && $event.preventDefault()">
      <form @submit.prevent="toggleFavorite(starTarget, true)" autocomplete="off">
        <h2>{{ t('stars.label') }}</h2>
        <label>{{ t('batch.write') }}
          <input required type="password" v-model.trim="writeToken" autocomplete="new-password" :placeholder="t('library.token')" :disabled="busy">
        </label>
        <footer>
          <button type="button" @click="starDialog.close()" :disabled="busy">{{ t('share.cancel') }}</button>
          <button class="primary" :disabled="busy">{{ t('organize.save') }}</button>
        </footer>
      </form>
    </dialog>
    <dialog ref="editor" class="delete-dialog organize prompt-editor" aria-labelledby="organize-title"
      @cancel="editing && $event.preventDefault()" @close="draft = null; writeToken = ''">
      <form v-if="draft" autocomplete="off" @submit.prevent="saveEdits">
        <h2 id="organize-title">{{ draft.batch ? t('organize.edit') + ' · ' + draft.indexes.length : t('organize.editPrompt') }}</h2>
        <p v-if="draft.batch">{{ t('organize.batch') }}</p>
        <label v-else>{{ t('share.text') }}
          <textarea v-model="draft.text" required rows="6" :disabled="editing"></textarea>
        </label>
        <label><input v-if="draft.batch" :disabled="editing" type="checkbox" v-model="draft.setCategory">{{ t('organize.category') }}</label>
        <input v-model.trim="draft.category" :disabled="!draft.setCategory || editing" list="known-categories"
          :placeholder="t(draft.setCategory ? 'organize.empty' : 'organize.keep')" maxlength="80">
        <datalist id="known-categories"><option v-for="c in categoryOptions" :key="c" :value="c" /></datalist>
        <label><input v-if="draft.batch" :disabled="editing" type="checkbox" v-model="draft.setTags">{{ t('organize.tags') }}</label>
        <div class="tag-list">
          <button v-for="tag in draft.tags" :key="tag" type="button" :disabled="editing || !draft.setTags"
            :aria-label="t('organize.remove') + ' ' + tag" @click="draft.tags = draft.tags.filter(t => t !== tag)">{{ tag }} ×</button>
        </div>
        <input class="tag-entry" v-model="draft.input" :disabled="!draft.setTags || editing"
          :placeholder="t(draft.setTags ? 'organize.hint' : 'organize.keep')"
          @keydown.enter.prevent="!$event.isComposing && addTags()" @blur="addTags">
        <label v-if="draft.needsToken">{{ t('batch.write') }}
          <input type="password" required v-model.trim="writeToken" autocomplete="new-password" :placeholder="t('library.token')" :disabled="editing">
        </label>
        <p role="alert" v-if="draft.error">{{ draft.error }}</p>
        <footer>
          <button type="button" @click="editor.close()" :disabled="editing">{{ t('share.cancel') }}</button>
          <button class="primary" :disabled="editing || (draft.batch ? !(draft.setTags || draft.setCategory) : !draft.text.trim())">{{ t(editing ? 'organize.saving' : 'organize.save') }}</button>
        </footer>
      </form>
    </dialog>
    <dialog ref="deleteDialog" class="delete-dialog" aria-labelledby="delete-title"
      @cancel="deleting && $event.preventDefault()" @close="writeToken = ''; deleteError = ''">
      <form autocomplete="off" @submit.prevent="deleteSelection">
        <h2 id="delete-title">{{ countText('confirm') }}</h2>
        <strong>{{ repo }}</strong>
        <p>{{ t('batch.note') }}</p>
        <ol><li v-for="item in selectedPrompts" :key="item.index">{{ item.tags.join(' · ') }} · {{ item.category }} · {{ item.text }}</li></ol>
        <label>{{ t('batch.write') }}
          <input type="password" v-model.trim="writeToken" autocomplete="new-password" :placeholder="t('batch.token')" :disabled="deleting">
        </label>
        <p role="alert" v-if="deleteError">{{ deleteError }}</p>
        <footer>
          <button type="button" @click="deleteDialog.close()" :disabled="deleting" autofocus>{{ t('share.cancel') }}</button>
          <button class="danger" :disabled="deleting">{{ t(deleting ? 'batch.busy' : 'batch.remove') }}</button>
        </footer>
      </form>
    </dialog>
    <!-- 已选提示词模态框 -->
    <dialog ref="reviewDialog" class="modal-overlay" aria-labelledby="review-title"
      @cancel.prevent="closeModal" @click.self="closeModal">
      <div class="modal-container" v-if="reviewing">
        <div class="modal-header">
          <h2 id="review-title">{{ t('modal.title').replace('{count}', selectedPrompts.length) }}</h2>
          <button class="close-btn" :aria-label="t('social.close')" @click="closeModal">×</button>
        </div>
        <div class="modal-body">
          <div v-for="(prompt, index) in selectedPrompts" :key="index" class="selected-prompt-item">
            <div class="selected-prompt-header">
              <span class="category-tag" :style="categoryColor(prompt.category)">
                {{ prompt.category || t('organize.empty') }}
              </span>
              <div class="tag-list"><span v-for="tag in prompt.tags" :key="tag" class="keyword-tag">{{ tag }}</span></div>
              <button class="remove-btn" @click="removeSelectedPrompt(prompt)">
                {{ t('modal.remove') }}
              </button>
            </div>
            <div class="selected-prompt-content" @click="copyPrompt(prompt.text)">
              {{ prompt.text }}
              <div class="copy-hint">{{ t('prompts.copyHint') }}</div>
            </div>
          </div>
          <div v-if="!selectedPrompts.length" class="no-selected">
            <p>{{ t('modal.noSelected') }}</p>
          </div>
        </div>
        <div class="modal-footer">
          <a href="https://github.com/shalom-lab/easy-prompt"
             target="_blank" rel="noopener noreferrer"
             class="easy-prompt-link"
             :title="t('header.easyPrompt')">
            <svg height="17" width="17" aria-hidden="true" viewBox="0 0 16 16" class="github-icon">
              <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
            </svg>
            Easy Prompt
          </a>
          <div class="modal-actions">
            <button class="clear-btn" @click="clearSelected" :disabled="!selectedPrompts.length">
              {{ t('modal.clearAll') }}
            </button>
            <button class="export-modal-btn" @click="exportSelected" :disabled="!selectedPrompts.length">
              {{ t('modal.export') }}
            </button>
          </div>
        </div>
      </div>
    </dialog>

    <div role="status" class="toast" :class="{ 'show-toast': showToast }">
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { messages, languages, preferredLanguage } from './locales'

import PromptText from './PromptText.vue'
import StarIcon from './StarIcon.vue'
import LibraryArt from './LibraryArt.vue'
import SocialDialog from './SocialDialog.vue'
import ShareDialog from './ShareDialog.vue'
import { readCredentials, saveCredentials, forgetCredentials } from './credentials.mjs'
import { featuredCopy, publicRecord, addFromMarket, readSnapshot, changeFavorite, removeRecords, organizeRecords, splitTags, repositoryName } from './private'


const brandUrl = import.meta.env.BASE_URL + 'logo.svg'
const layout = ref('grid')
try {
  if (localStorage.getItem('awesome.layout') === 'list') layout.value = 'list'
} catch { /* Storage may be disabled. */ }
watch(layout, mode => {
  try { localStorage.setItem('awesome.layout', mode) } catch { /* In-memory preference only. */ }
})

const market = ref([])
const favoritesOnly = ref(false)
const addDialog = ref(null)
const destination = ref('')
const pendingAdd = ref([])
const addError = ref('')
const reuseSaved = computed(() => savedPair.value && destination.value === saved.value.repo)
function openAdd(items) {
  if (personal.value || busy.value || !items.length || items.some(p => !market.value.includes(p))) return
  pendingAdd.value = items.map(publicRecord)
  destination.value = saved.value.repo
  addError.value = writeToken.value = ''
  addDialog.value.showModal()
}
async function saveMarket() {
  if (personal.value || busy.value || !pendingAdd.value.length) return
  busy.value = true
  addError.value = ''
  try {
    const added = await addFromMarket(destination.value, writeToken.value || (reuseSaved.value ? saved.value.token : ''), pendingAdd.value)
    addDialog.value.close()
    selectedPrompts.value = []
    showToastMessage(added ? 'added' : 'exists', { count: added })
  } catch (error) {
    addError.value = t.value(['409', '422'].includes(error.message) ? 'batch.conflict'
      : ['401', '403', '404', 'invalid', 'private'].includes(error.message) ? 'library.denied' : 'organize.error')
  } finally {
    busy.value = false
    writeToken.value = ''
  }
}
const starDialog = ref(null)
const starTarget = ref(null)
function isFavorite(item) { return !!item.favorite }
function matchesPin(item) {
  return !personal.value || pinScope.value === 'all' || item.pinned === (pinScope.value === 'pinned')
}
const favoriteCount = computed(() => prompts.value.filter(p => isFavorite(p) && matchesPin(p)).length)
async function toggleFavorite(item, retry = false) {
  if (busy.value || !personal.value) return
  const favorite = !isFavorite(item)
  const request = controller
  busy.value = true
  failure.value = ''
  const updated = Math.max(Date.now(), (item.favoriteUpdatedAt || 0) + 1)
  try {
    const sha = await changeFavorite(repo.value, writeToken.value || saved.value.token, snapshotSha.value, item.index, favorite, updated)
    if (request !== controller || !personal.value) return
    snapshotSha.value = sha
    Object.assign(snapshot.value[item.index], { favorite, favoriteUpdatedAt: updated })
    selectedPrompts.value = selectedPrompts.value.map(p => prompts.value[p.index])
    starDialog.value.close()
  } catch (e) {
    if (request !== controller || !personal.value) return
    if (!retry && ['401', '403', '404'].includes(e.message)) {
      starTarget.value = item
      starDialog.value.showModal()
    } else {
      starDialog.value.close()
      failure.value = t.value(['409', '422'].includes(e.message) ? 'batch.conflict' : 'organize.error')
    }
  } finally {
    if (request === controller) {
      busy.value = false
      writeToken.value = ''
    }
  }
}
const social = ref(null)
const collection = ref(null)
const missingCount = ref(0)
async function publicId(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(bytes, 0, 8), b => b.toString(16).padStart(2, '0')).join('')
}

function openSocial(items) {
  const url = new URL(location.pathname, location.origin)
  if (items.length) {
    if (personal.value || items.some(item => !market.value.includes(item))) return
    const ids = items.map(item => item.publicId)
    url.hash = 'prompts=' + ids.join('.')
  }
  social.value = { url: url.href, count: items.length }
}

function loadCollection() {
  const hash = location.hash
  if (!/^#prompts=[a-f0-9]{16}(\.[a-f0-9]{16})*$/.test(hash)) {
    collection.value = null
    return
  }
  const requested = new Set(hash.slice(9).split('.'))
  collection.value = market.value.filter(item => requested.delete(item.publicId))
  missingCount.value = requested.size
  if (!personal.value) resetFilters()
}
function clearCollection() {
  history.replaceState(null, '', location.pathname)
  collection.value = null
  resetFilters()
}

const marketCategories = computed(() => [...new Set(market.value.map(p => p.category).filter(Boolean))])
const sharing = ref(null)
function openSubmission(items) {
  if (!personal.value || busy.value || !items.length) return
  sharing.value = items.map(item => publicRecord(snapshot.value[item.index]))
}
const activeTab = ref('featured')
const personal = computed(() => activeTab.value === 'mine')
const snapshot = ref(null)
const snapshotSha = ref('')
const deleteDialog = ref(null)
const writeToken = ref('')
const deleting = ref(false)
const deleteError = ref('')
function countText(key) {
  return t.value('batch.' + key).replace('{count}', selectedPrompts.value.length)
}
function selectResults() {
  selectedPrompts.value.push(...filteredPrompts.value.filter(p => !isSelected(p)))
}
function confirmDelete() {
  if (personal.value && !busy.value && selectedPrompts.value.length) deleteDialog.value.showModal()
}
async function deleteSelection() {
  if (deleting.value || busy.value || !personal.value || !deleteDialog.value.open) return
  deleting.value = true
  deleteError.value = ''
  const indexes = selectedPrompts.value.map(p => p.index)
  try {
    snapshotSha.value = await removeRecords(repo.value, writeToken.value || saved.value.token, snapshotSha.value, indexes)
    const removed = new Set(indexes)
    snapshot.value = snapshot.value.filter((_, i) => !removed.has(i))
    resetFilters()
    deleteDialog.value.close()
  } catch (err) {
    deleteError.value = t.value(['409', '422'].includes(err.message) ? 'batch.conflict' : 'batch.error')
  } finally {
    deleting.value = false
    writeToken.value = ''
  }
}

function categoryColor(category) {
  const hues = [216, 266, 163, 334, 188, 29, 240, 351]
  const hash = [...category].reduce((sum, char) => sum * 31 + char.codePointAt(0) | 0, 0)
  return { '--hue': hues[Math.abs(hash) % hues.length] }
}
const pinScope = ref('all')
const editor = ref(null)
const draft = ref(null)
const editing = ref(false)
const categoryOptions = computed(() => [...new Set([...marketCategories.value, ...(snapshot.value || []).map(p => p.category).filter(Boolean)])])
async function openEditor(items, categorize = false) {
  if (busy.value || !personal.value || !items.length) return
  const batch = categorize
  const first = snapshot.value[items[0].index]
  draft.value = { indexes: items.map(p => p.index), batch, setCategory: true, setTags: !batch,
    text: batch ? '' : first.text, category: batch ? '' : first.category, tags: batch ? [] : [...first.tags], input: '', error: '', needsToken: false }
  await nextTick()
  editor.value.showModal()
  if (categorize) editor.value.querySelector('input[list]').focus()
}
function addTags() {
  const d = draft.value
  if (!d || !d.setTags) return
  d.tags = [...new Set([...d.tags, ...splitTags(d.input)])]
  d.input = ''
}
async function saveEdits() {
  if (!editor.value.open || editing.value || !personal.value || busy.value) return
  addTags()
  const d = draft.value
  const patch = {}
  const original = d.batch ? null : snapshot.value[d.indexes[0]]
  if (original && !d.text.trim()) return
  if (original && d.text !== original.text) patch.text = d.text
  if (d.setCategory && d.category !== original?.category) patch.category = d.category
  if (d.setTags && JSON.stringify(d.tags) !== JSON.stringify(original?.tags)) patch.tags = d.tags
  if (!Object.keys(patch).length) {
    editor.value.close()
    return
  }
  d.error = ''
  editing.value = true
  try {
    snapshotSha.value = await organizeRecords(repo.value, writeToken.value || saved.value.token, snapshotSha.value, d.indexes, patch)
    for (const i of d.indexes) Object.assign(snapshot.value[i], patch)
    resetFilters()
    editor.value.close()
    showToastMessage(d.batch ? 'organized' : 'promptSaved')
  } catch (err) {
    if (['401', '403', '404'].includes(err.message)) {
      if (d.needsToken) d.error = t.value('library.denied')
      d.needsToken = true
      nextTick(() => editor.value.querySelector('input[type=password]')?.focus())
    } else {
      d.error = t.value(['409', '422'].includes(err.message) ? 'batch.conflict' : 'organize.error')
    }
  } finally {
    editing.value = false
    writeToken.value = ''
  }
}

const saved = ref(readCredentials())
const repo = ref(saved.value.repo)
const draftToken = ref('')
const savedPair = computed(() => !!(saved.value.repo && saved.value.token))
const hasStorage = computed(() => !!(saved.value.repo || saved.value.token))
const canReuse = computed(() => savedPair.value && saved.value.repo === repo.value)

const busy = ref(false)
const failure = ref('')
let controller
const prompts = computed(() => personal.value
  ? (snapshot.value || []).map((item, index) => ({
      ...item, index,
      category: item.category || t.value('organize.empty')
    }))
  : (collection.value ?? market.value))

function resetFilters() {
  favoritesOnly.value = false
  pinScope.value = 'all'
  selectedCategories.value = []
  selectedTags.value = []
  closeModal()
  selectedPrompts.value = []
  searchQuery.value = tagFilter.value = ''
  expanded.value = showFilters.value = false
  showAllTags.value = false
}
function disconnect() {
  sharing.value = null
  showToast.value = false
  controller?.abort()
  controller = null
  starTarget.value = null
  busy.value = false
  snapshotSha.value = ''
  snapshot.value = null
  draftToken.value = writeToken.value = failure.value = ''
  saved.value = readCredentials()
  repo.value = saved.value.repo
  resetFilters()
}
function switchTab(next) {
  if (next === activeTab.value) return
  if (next === 'mine' && activeTab.value === 'settings' && !savedPair.value) {
    document.querySelector('.login input')?.focus()
    return
  }
  disconnect()
  activeTab.value = next === 'mine' && !savedPair.value ? 'settings' : next
  if (personal.value) connect(false)
}

function clearCredentials() {
  if (!window.confirm(t.value('library.confirm'))) return
  try {
    forgetCredentials()
    disconnect()
  } catch {
    failure.value = t.value('library.storageError')
  }
}

async function connect(persist) {
  if (busy.value) return
  const request = controller = new AbortController()
  busy.value = true
  failure.value = ''
  const timer = setTimeout(() => request.abort(), 20000)
  try {
    const name = repositoryName(repo.value)
    const key = draftToken.value || (canReuse.value ? saved.value.token : '')
    const data = await readSnapshot(name, key, request.signal)
    if (!request.signal.aborted && controller === request) {
      if (persist) {
        try {
          saveCredentials(name, key)
          saved.value = { repo: name, token: key }
          repo.value = name
        } catch {
          saved.value = readCredentials()
          failure.value = t.value('library.storageError')
          return
        }
      }
      resetFilters()
      activeTab.value = 'mine'
      snapshot.value = data.items
      snapshotSha.value = data.sha
    }
  } catch (error) {
    if (controller === request && busy.value) {
      if (!snapshot.value) activeTab.value = 'settings'
      const status = /^\d{3}$/.test(error.message) ? ' (' + error.message + ')' : ''
      failure.value = t.value(['401', '403'].includes(error.message) ? 'library.denied' : 'library.error') + status
    }
  } finally {
    clearTimeout(timer)
    if (controller === request) {
      busy.value = false
      draftToken.value = ''
    }
  }
}
const selectedPrompts = ref([])
const selectedCategories = ref([])
const selectedTags = ref([])
const searchQuery = ref('')
const showToast = ref(false)
const toastMessage = ref('')
const darkMode = ref(false)
const showAllTags = ref(false)
const tagFilter = ref('')
const reviewDialog = ref(null)
const reviewing = ref(false)
const currentLang = ref(preferredLanguage())

// 翻译函数
const t = computed(() => (key) => {
  const keys = key.split('.')
  let value = messages[currentLang.value]
  for (const k of keys) {
    if (!value || !value[k]) return key
    value = value[k]
  }
  return value
})

// 从系统偏好设置初始化暗黑模式
onMounted(() => {
  // 检测系统偏好
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  darkMode.value = prefersDark

  window.addEventListener('hashchange', loadCollection)
  loadPrompts()
})

// 加载提示词数据
const loadPrompts = async () => {
  try {
    const response = await fetch(import.meta.env.BASE_URL + 'awesome_prompts.json')
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    market.value = await Promise.all(data.map(async (p, index) => ({
      ...publicRecord(p), index, publicId: await publicId(p.text)
    })))
    loadCollection()
  } catch (error) {
    console.error('Failed to load prompts:', error)
    showToastMessage('marketError')
  }
}

// 获取唯一的分类列表
const expanded = ref(false)
const showFilters = ref(false)
const visibleCategories = computed(() => expanded.value ? uniqueCategories.value
  : uniqueCategories.value.filter((c, i) => i < 6 || selectedCategories.value.includes(c)))
const uniqueCategories = computed(() => {
  return [...new Set(prompts.value.map(p => p.category))]
})

// 获取唯一的关键词列表
const tagCounts = computed(() => {
  const counts = new Map()
  for (const item of prompts.value) {
    for (const tag of item.tags) counts.set(tag, (counts.get(tag) || 0) + 1)
  }
  return counts
})
const uniqueTags = computed(() => [...tagCounts.value.keys()].sort((a,b) =>
  tagCounts.value.get(b) - tagCounts.value.get(a) || a.localeCompare(b, currentLang.value)))

// 过滤后的关键词列表
const filteredUniqueTags = computed(() => {
  if (!tagFilter.value) {
    return uniqueTags.value
  }
  return uniqueTags.value.filter(keyword =>
    keyword.toLowerCase().includes(tagFilter.value.toLowerCase())
  )
})

// 显示的关键词（可能受限制）
const filteredTags = computed(() => {
  if (showAllTags.value) {
    return filteredUniqueTags.value
  }
  return filteredUniqueTags.value.slice(0, 20)
})


// 根据筛选条件过滤prompts
const filteredPrompts = computed(() => {
  return prompts.value.filter(prompt => {
    if (favoritesOnly.value && !isFavorite(prompt)) return false
    if (!matchesPin(prompt)) return false
    // 分类筛选
    const categoryMatch = selectedCategories.value.length === 0 ||
      selectedCategories.value.includes(prompt.category)

    // 关键词筛选
    const keywordMatch = selectedTags.value.length === 0 ||
      selectedTags.value.some(k => prompt.tags.includes(k))

    // 搜索筛选
    const searchMatch = !searchQuery.value ||
      prompt.category.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      prompt.text.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      prompt.tags.some(k => k.toLowerCase().includes(searchQuery.value.toLowerCase()))

    return categoryMatch && keywordMatch && searchMatch
  })
})

// 获取每个分类的提示词数量
const getCategoryCount = (category) => {
  return prompts.value.filter(p => p.category === category).length
}

// 切换分类选择
const toggleCategory = (category) => {
  if (selectedCategories.value.includes(category)) {
    selectedCategories.value = selectedCategories.value.filter(c => c !== category)
  } else {
    selectedCategories.value = [category] // 单选模式
  }
}

// 复制prompt到剪贴板
const copyPrompt = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    showToastMessage('copied')
  } catch (err) {
    console.error('复制失败:', err)
    showToastMessage('copyFailed')
  }
}

// 显示提示消息
let toastTimer
const showToastMessage = (messageKey, params = {}) => {
  let message = t.value(`toast.${messageKey}`)
  for (const [key, value] of Object.entries(params)) {
    message = message.replace(`{${key}}`, value)
  }
  toastMessage.value = message
  showToast.value = true

  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { showToast.value = false }, 2000)
}

// 导出选中的prompts
const exportSelected = () => {
  try {
    const exportData = selectedPrompts.value.map(p => personal.value ? snapshot.value[p.index] : featuredCopy(p))
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)

    const today = new Date()
    const dateStr = today.getFullYear() +
      ('0' + (today.getMonth() + 1)).slice(-2) +
      ('0' + today.getDate()).slice(-2)
    const fileName = `awesome_prompts_${dateStr}.json`

    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    closeModal()

    showToastMessage('exported', { count: selectedPrompts.value.length })
  } catch (error) {
    console.error('导出失败:', error)
    showToastMessage('exportFailed')
  }
}

// 切换关键词选择
const toggleTag = (keyword) => {
  if (selectedTags.value.includes(keyword)) {
    selectedTags.value = selectedTags.value.filter(k => k !== keyword)
  } else {
    selectedTags.value.push(keyword)
  }
}

// 切换暗黑模式
const toggleDarkMode = () => {
  darkMode.value = !darkMode.value
}

watch(currentLang, (lang, oldLang) => {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang
  if (oldLang) {
    try { localStorage.setItem('awesome.locale', lang) } catch { /* Session-only browsing */ }
  }
  if (!personal.value || !oldLang) return
  selectedPrompts.value = selectedPrompts.value.map(p => prompts.value[p.index])
  selectedCategories.value = selectedCategories.value.map(c =>
    c === messages[oldLang].organize.empty ? t.value('organize.empty') : c)
}, { immediate: true })
watch(darkMode, (newValue) => {
  if (newValue) {
    document.documentElement.classList.add('dark-theme')
    document.body.classList.add('dark-theme')
  } else {
    document.documentElement.classList.remove('dark-theme')
    document.body.classList.remove('dark-theme')
  }
}, { immediate: true })

// 添加新函数：切换提示词选择
const selectedIndexes = computed(() => new Set(selectedPrompts.value.map(p => p.index)))
const isSelected = prompt => selectedIndexes.value.has(prompt.index)
const togglePromptSelection = (prompt) => {
  if (isSelected(prompt)) {
    selectedPrompts.value = selectedPrompts.value.filter(p => p.index !== prompt.index)
  } else {
    selectedPrompts.value.push(prompt)
  }
}

async function showSelectedPrompts() {
  reviewing.value = true
  await nextTick()
  if (reviewing.value) reviewDialog.value.showModal()
}

function closeModal() {
  reviewDialog.value?.close()
  reviewing.value = false
}

// 从已选列表中移除提示词
const removeSelectedPrompt = (prompt) => {
  selectedPrompts.value = selectedPrompts.value.filter(p => p.index !== prompt.index)
}

// 清空所有已选提示词
const clearSelected = () => {
  closeModal()
  selectedPrompts.value = []
}
</script>

<style>
/* 颜色变量定义 */
:root {
  /* 主色调 */
  --primary-color: #4361ee;
  --primary-dark-color: #3a56d4;
  --secondary-color: #4cc9f0;
  --accent-color: #f72585;
  --success-color: #4ade80;
  --warning-color: #fbbf24;
  --danger-color: #ef4444;

  /* 亮色模式 */
  --bg-color: #f8fafc;
  --card-bg: #ffffff;
  --input-bg: #ffffff;
  --text-color: #1e293b;
  --text-secondary: #64748b;
  --border-color: #e2e8f0;
  --shadow-color: rgba(0, 0, 0, 0.05);

  /* 类别颜色 */
  --category-dev: #4361ee;
  --category-code: #3a0ca3;
  --category-image: #7209b7;
  --category-chat: #f72585;
  --category-business: #4cc9f0;
  --category-analysis: #4ade80;
  --category-default: #64748b;

  background-color: var(--bg-color);
}

/* 暗色模式变量 */
.dark-mode {
  --bg-color: #121212;
  --card-bg: #1e1e1e;
  --card-dark-bg: #1e1e1e;
  --input-bg: #2d2d2d;
  --input-dark-bg: #2d2d2d;
  --text-color: #ffffff;
  --text-dark-color: #ffffff;
  --text-secondary: #b0b0b0;
  --border-color: #333333;
  --border-dark-color: #333333;
  --shadow-color: rgba(0, 0, 0, 0.3);

  /* 暗色模式类别颜色 - 更亮更柔和 */
  --category-dev: #60a5fa;
  --category-code: #818cf8;
  --category-image: #c084fc;
  --category-chat: #f472b6;
  --category-business: #38bdf8;
  --category-analysis: #4ade80;
  --category-default: #94a3b8;
}

/* 全局样式 */
html,
body {
  background-color: var(--bg-color);
  margin: 0;
  padding: 0;
  min-height: 100vh;
  transition: background-color 0.3s ease;
}

body.dark-theme {
  background-color: #121212;
}

/* 基础布局 */
.app-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  background-color: var(--bg-color);
  color: var(--text-color);
  min-height: 100vh;
  transition: background-color 0.2s ease;
}

/* 搜索框 */
.search-container {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 15px 20px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  font-size: 16px;
  background-color: var(--card-bg);
  color: var(--text-color);
  transition: all 0.3s;
  box-shadow: 0 2px 4px var(--shadow-color);
}

.search-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.3);
}

.dark-mode .search-input {
  background-color: var(--card-dark-bg);
  color: var(--text-dark-color);
  border-color: var(--border-dark-color);
}

/* 类别标签 */
.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 30px;
  padding-top: 10px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
  overflow-x: auto;
  scrollbar-width: thin;
}

.tab-btn {
  padding: 8px 16px;
  border-radius: 20px;
  border: none;
  background-color: var(--card-bg);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 4px var(--shadow-color);
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  box-sizing: border-box;
}

.dark-mode .tab-btn {
  background-color: var(--card-dark-bg);
  color: var(--text-dark-color);
}

.tab-btn:hover {
  transform: translateY(0px);
  opacity: 0.8;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.tab-btn.active {
  background-color: var(--primary-color);
  color: white;
  box-sizing: border-box;
}

.tab-count {
  background-color: rgba(255, 255, 255, 0.3);
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
}

.tab-btn-all {
  color: #000000;
  width: 60px;
  text-align: center !important;
}

.tab-btn-all.active {
  background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
  color: white;
}

/* 主内容区域 */
.main-content {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 30px;
}

/* 过滤器样式 */
.filters {
  background: var(--card-bg);
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 6px var(--shadow-color);
  position: sticky;
  top: 20px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
}

.dark-mode .filters {
  background-color: var(--card-dark-bg);
  box-shadow: 0 4px 6px var(--shadow-dark-color);
}

.filter-section {
  margin-bottom: 25px;
}

.filter-section h3 {
  margin-bottom: 15px;
  color: var(--text-color);
  font-size: 18px;
  font-weight: 600;
  position: relative;
  padding-bottom: 8px;
}

.filter-section h3::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  border-radius: 3px;
}

.keyword-search {
  margin-bottom: 15px;
}

.keyword-search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 14px;
  background-color: var(--card-bg);
  color: var(--text-color);
  transition: all 0.2s;
}

.keyword-search-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.2);
}

.dark-mode .keyword-search-input {
  background-color: var(--card-dark-bg);
  color: var(--text-dark-color);
  border-color: var(--border-dark-color);
}

.keywords {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-label {
  display: flex;
  align-items: center;
  position: relative;
  padding-left: 35px;
  cursor: pointer;
  font-size: 15px;
  user-select: none;
  transition: all 0.2s;
}

.filter-label:hover {
  color: var(--primary-color);
}

.filter-label input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  background-color: #eee;
  border-radius: 4px;
  transition: all 0.2s;
}

.dark-mode .checkmark {
  background-color: #555;
}

.filter-label:hover input~.checkmark {
  background-color: #ccc;
}

.filter-label input:checked~.checkmark {
  background-color: var(--primary-color);
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.filter-label input:checked~.checkmark:after {
  display: block;
}

.filter-label .checkmark:after {
  left: 7px;
  top: 3px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.label-text {
  flex: 1;
}

.show-more-btn {
  margin-top: 15px;
  background: transparent;
  border: 1px solid var(--border-color);
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--text-color);
  transition: all 0.2s;
  width: 100%;
}

.show-more-btn:hover {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

/* 提示词列表 */
.prompt-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
  align-content: start;
}

.prompt-card {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s;
  box-shadow: 0 4px 6px var(--shadow-color);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
}

.dark-mode .prompt-card {
  background-color: var(--card-dark-bg);
  box-shadow: 0 4px 6px var(--shadow-dark-color);
  border-color: var(--border-dark-color);
}

.prompt-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.prompt-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0px;
  cursor: pointer;
  padding: 5px;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.prompt-header:hover {
  background-color: rgba(0, 0, 0, 0.03);
}

.dark-mode .prompt-header:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.select-container {
  position: relative;
  display: inline-block;
  width: 24px;
  height: 24px;
}

.select-container input {
  opacity: 0;
  width: 0;
  height: 0;
}

.select-checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 24px;
  width: 24px;
  background-color: #eee;
  border-radius: 4px;
  transition: all 0.2s;
}

.dark-mode .select-checkmark {
  background-color: #555;
}

.select-container:hover .select-checkmark {
  background-color: #ccc;
}

.select-container input:checked~.select-checkmark {
  background-color: var(--primary-color);
}

.select-checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.select-container input:checked~.select-checkmark:after {
  display: block;
}

.select-container .select-checkmark:after {
  left: 9px;
  top: 5px;
  width: 6px;
  height: 12px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.category-tag {
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  color: white;
}

.category-default {
  background: linear-gradient(135deg, #64748b, #94a3b8);
}

.prompt-content {
  margin: 15px 0;
  padding: 15px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: 8px;
  position: relative;
  cursor: pointer;
  transition: all 0.2s;
  flex-grow: 1;
  line-height: 1.5;
}

.dark-mode .prompt-content {
  background-color: rgba(255, 255, 255, 0.05);
}

.prompt-content:hover {
  background: rgba(67, 97, 238, 0.1);
}

.copy-hint {
  position: absolute;
  right: 10px;
  bottom: 10px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.2s;
}

.prompt-content:hover .copy-hint {
  opacity: 1;
}

.prompt-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.keyword-tag {
  background: rgba(0, 0, 0, 0.05);
  color: var(--text-color);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 13px;
  transition: all 0.2s;
  cursor: pointer;
}

.dark-mode .keyword-tag {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-dark-color);
}

.keyword-tag:hover {
  background-color: var(--primary-color);
  color: white;
  transform: translateY(-2px);
}

/* 提示消息 */
.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  z-index: 1000;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  opacity: 0;
  visibility: hidden;
}

.show-toast {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
  visibility: visible;
}

.dark-mode .toast {
  background-color: rgba(0, 0, 0, 0.9);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* 无结果提示 */
.no-results {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  color: #6c757d;
}

.no-results-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

/* 动画效果 */
.prompt-fade-enter-active,
.prompt-fade-leave-active {
  transition: all 0.3s ease;
}

.prompt-fade-enter-from,
.prompt-fade-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

/* 响应式布局 */
@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
  }

  .filters {
    position: static;
    margin-bottom: 30px;
  }
}

@media (max-width: 768px) {
  .prompt-list {
    grid-template-columns: 1fr;
  }

  .category-tabs {
    padding-bottom: 10px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
}

body:has(dialog[open]) { overflow: hidden; }
.modal-overlay {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
}
.modal-overlay[open] { display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; }
.modal-overlay::backdrop { background: #10182880; }
.modal-container {
  background-color: var(--card-bg);
  border-radius: 16px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modal-appear 0.3s ease;
}

.dark-mode .modal-container {
  background-color: var(--card-dark-bg);
}

@keyframes modal-appear {
  from {
    opacity: 0;
    transform: translateY(50px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dark-mode .modal-header {
  border-color: var(--border-dark-color);
}

.modal-header h2 {
  margin: 0;
  font-size: 20px;
  color: var(--text-color);
}

.dark-mode .modal-header h2 {
  color: var(--text-dark-color);
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-color);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.close-btn:hover {
  background-color: rgba(0, 0, 0, 0.1);
}

.dark-mode .close-btn {
  color: var(--text-dark-color);
}

.dark-mode .close-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.modal-body {
  padding: 20px;
  overflow-y: auto;
  max-height: calc(90vh - 140px);
}

.selected-prompt-item {
  background-color: rgba(0, 0, 0, 0.02);
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid var(--border-color);
}

.dark-mode .selected-prompt-item {
  background-color: rgba(255, 255, 255, 0.05);
  border-color: var(--border-dark-color);
}

.selected-prompt-header {
  gap: 6px;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.remove-btn {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.remove-btn:hover {
  background-color: #c82333;
}

.selected-prompt-content {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 10px;
  background-color: rgba(0, 0, 0, 0.03);
  border-radius: 6px;
  margin-bottom: 10px;
  position: relative;
  cursor: pointer;
}

.dark-mode .selected-prompt-content {
  background-color: rgba(255, 255, 255, 0.05);
}

.selected-prompt-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.no-selected {
  text-align: center;
  padding: 30px 0;
  color: #6c757d;
}

.modal-footer {
  padding: 15px 20px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dark-mode .modal-footer {
  border-color: var(--border-dark-color);
}

.easy-prompt-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--text-secondary);
  font: 600 13px system-ui;
  text-decoration: none;
  white-space: nowrap;
}

.easy-prompt-link:hover { color: var(--ink); }

.modal-actions {
  display: flex;
  margin-left: auto;
  gap: 10px;
}

.clear-btn {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.clear-btn:hover {
  background-color: #5a6268;
}

.clear-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.export-modal-btn {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.export-modal-btn:hover {
  background-color: var(--primary-dark-color);
}

.export-modal-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 响应式调整 */
@media (max-width: 768px) {




  .modal-container {
    width: 95%;
    max-height: 95vh;
  }

  .modal-body {
    max-height: calc(95vh - 140px);
  }
}

</style>

<style src="./library.css"></style>
