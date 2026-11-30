<script setup lang="ts">
useSeoMeta({
  title: 'MeteorNvim',
  titleTemplate: '%s · Elevating Neovim to new heights',
  description: 'A Neovim distribution with LSP autocompletion, a theme switcher, Discord Rich Presence, inlay hints and a context menu, ready on first launch.',
})

const logo = useLogo()

const languages = ['Rust', 'TypeScript', 'Go', 'Python', 'C++', 'Zig', 'C#', 'Kotlin', 'Vue', 'Java']

// Every page in content/3.languages
const languagePages = [
  ['Bash / Shell', 'bash'],
  ['C / C++', 'cpp'],
  ['C#', 'csharp'],
  ['CSS / SCSS', 'css'],
  ['Dart / Flutter', 'dart'],
  ['Docker', 'docker'],
  ['Elixir', 'elixir'],
  ['Go', 'go'],
  ['Haskell', 'haskell'],
  ['HTML', 'html'],
  ['Java', 'java'],
  ['JavaScript / TypeScript', 'javascript'],
  ['JSON / YAML', 'json'],
  ['Kotlin', 'kotlin'],
  ['LaTeX', 'latex'],
  ['Lua', 'lua'],
  ['Markdown', 'markdown'],
  ['Nix', 'nix'],
  ['OCaml', 'ocaml'],
  ['PHP', 'php'],
  ['Python', 'python'],
  ['Ruby', 'ruby'],
  ['Rust', 'rust'],
  ['SQL', 'sql'],
  ['Svelte', 'svelte'],
  ['Swift', 'swift'],
  ['Terraform', 'terraform'],
  ['TOML', 'toml'],
  ['Vue', 'vue'],
  ['XML', 'xml'],
  ['Zig', 'zig'],
]

const install = `git clone https://github.com/MeteorNvim/MeteorNvim ~/.config/nvim
nvim`

const extras = [
  { icon: 'play_circle', title: 'Run, build & test', subtitle: 'F6, F7, F8 for projects and single files, errors to the quickfix list', to: '/editor/projects' },
  { icon: 'bug_report', title: 'Debugger', subtitle: 'Breakpoints and stepping with F5, F9, F10, F11, values inline', to: '/editor/debugging' },
  { icon: 'science', title: 'Testing', subtitle: 'Run tests with Space T, check programs against input/output cases', to: '/editor/testing' },
  { icon: 'terminal', title: 'Floating terminal', subtitle: 'Ctrl+T, plus lazygit on Space g', to: '/editor/terminal' },
  { icon: 'extension', title: 'lazy.nvim', subtitle: 'Lazy-loaded plugins, fast startup', to: '/editor/plugins' },
  { icon: 'account_tree', title: 'Treesitter', subtitle: 'Highlighting, auto tags and JSX-aware comments', to: '/editor/lsp' },
  { icon: 'commit', title: 'Git', subtitle: 'gitsigns in the gutter and vim-fugitive', to: '/editor/terminal' },
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 pb-20 md:px-10">
    <!-- Hero -->
    <section class="flex flex-col items-center pt-12 pb-10 text-center md:pt-20">
      <img :src="logo" alt="MeteorNvim logo" class="mb-6 h-28 w-28 drop-shadow-lg md:h-36 md:w-36">
      <NuxtLink to="/editor/projects" class="mb-5">
        <MChip icon="new_releases" tone="primary" clickable>New in 2.1: run, build and debug with one key</MChip>
      </NuxtLink>
      <h1 class="text-display-small font-medium text-on-surface md:text-display-medium">MeteorNvim</h1>
      <p class="mt-3 text-headline-small text-on-surface-variant">
        Neovim, ready for
        <MTypewriter :text="languages" tag="span" class="font-medium text-primary" :pause="1600" />
      </p>
      <p class="mt-5 max-w-2xl text-body-large text-on-surface-variant">
        A Neovim distribution with language servers, autocompletion, a theme switcher and Discord Rich Presence set up
        for you. Clone it, open Neovim, and start coding.
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <MButton to="/install" icon="download" size="lg">Get started</MButton>
        <a href="https://github.com/MeteorNvim/MeteorNvim" target="_blank" rel="noopener">
          <MButton variant="outlined" icon="code" size="lg">View on GitHub</MButton>
        </a>
      </div>
      <div class="mt-10 w-full max-w-2xl text-left">
        <ProsePre :code="install" language="bash" filename="Install">
          <code>{{ install }}</code>
        </ProsePre>
        <p class="text-center text-body-small text-on-surface-variant">
          Needs Neovim 0.12+, tree-sitter-cli and a Nerd Font; <code class="font-mono">:checkhealth meteor</code> checks them. See the
          <NuxtLink to="/install" class="text-primary underline underline-offset-2">requirements</NuxtLink>.
        </p>
      </div>
    </section>

    <!-- Tour -->
    <section class="mb-20">
      <h2 class="mb-2 text-headline-medium font-medium text-on-surface">What it feels like</h2>
      <p class="mb-8 max-w-2xl text-body-large text-on-surface-variant">
        A few keys you will press on day one, and what happens when you do.
      </p>
      <HomeTour />
    </section>

    <!-- Extras + languages -->
    <section class="grid gap-8 lg:grid-cols-2">
      <MCard variant="outlined">
        <div class="p-2">
          <h2 class="px-4 pt-4 pb-2 text-title-large font-medium text-on-surface">And also</h2>
          <MList>
            <MListItem
              v-for="e in extras"
              :key="e.title"
              :icon="e.icon"
              :title="e.title"
              :subtitle="e.subtitle"
              :to="e.to"
              trailing-icon="chevron_right"
              clickable
            />
          </MList>
        </div>
      </MCard>
      <MCard variant="outlined">
        <div class="flex h-full flex-col p-6">
          <h2 class="text-title-large font-medium text-on-surface">Your languages</h2>
          <p class="mt-2 mb-5 text-body-medium text-on-surface-variant">
            <code class="font-mono">:MeteorLanguages</code> installs the server, formatter and debugger for each one you pick.
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink v-for="l in languagePages" :key="l[1]" :to="`/languages/${l[1]}`">
              <MChip clickable icon="code">{{ l[0] }}</MChip>
            </NuxtLink>
          </div>
          <div class="mt-auto pt-6">
            <ProsePre code=":MeteorLanguages" language="vim">
              <code>:MeteorLanguages</code>
            </ProsePre>
          </div>
        </div>
      </MCard>
    </section>
  </div>
</template>
