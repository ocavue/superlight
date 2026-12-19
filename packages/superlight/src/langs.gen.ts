import type { BundledLanguageInfo } from 'lezer-highlighter'

export type BundledLanguage =
  | 'abap'
  | 'actionscript-3'
  | 'actionscript'
  | 'as3'
  | 'ada'
  | 'ahk'
  | 'ahk1'
  | 'angular'
  | 'angular-html'
  | 'apache'
  | 'apex'
  | 'apl'
  | 'applescript'
  | 'ara'
  | 'asciidoc'
  | 'adoc'
  | 'asm'
  | 'astro'
  | 'awk'
  | 'ballerina'
  | 'bash'
  | 'shellscript'
  | 'sh'
  | 'shell'
  | 'zsh'
  | 'batch'
  | 'bat'
  | 'cmd'
  | 'beancount'
  | 'berry'
  | 'be'
  | 'bibtex'
  | 'bicep'
  | 'bird2'
  | 'bird'
  | 'blade'
  | 'bsl'
  | '1c'
  | 'c3'
  | 'cadence'
  | 'cdc'
  | 'cairo'
  | 'chapel'
  | 'chpl'
  | 'clarity'
  | 'clojure'
  | 'clj'
  | 'cmake'
  | 'cobol'
  | 'codeowners'
  | 'codeql'
  | 'ql'
  | 'coffee'
  | 'coffeescript'
  | 'common-lisp'
  | 'lisp'
  | 'coq'
  | 'cpp'
  | 'c++'
  | 'c'
  | 'crystal'
  | 'csharp'
  | 'c#'
  | 'cs'
  | 'css'
  | 'csv'
  | 'cue'
  | 'cypher'
  | 'cql'
  | 'd'
  | 'dart'
  | 'dax'
  | 'diff'
  | 'dockerfile'
  | 'docker'
  | 'dotenv'
  | 'dream-maker'
  | 'edge'
  | 'elixir'
  | 'elm'
  | 'emacs-lisp'
  | 'elisp'
  | 'erb'
  | 'erlang'
  | 'erl'
  | 'fennel'
  | 'fish'
  | 'fluent'
  | 'ftl'
  | 'fortran'
  | 'fortran-free-form'
  | 'f90'
  | 'f95'
  | 'f03'
  | 'f08'
  | 'f18'
  | 'fsharp'
  | 'f#'
  | 'fs'
  | 'gdresource'
  | 'tscn'
  | 'tres'
  | 'gdscript'
  | 'gd'
  | 'gdshader'
  | 'genie'
  | 'gherkin'
  | 'git-commit'
  | 'git-rebase'
  | 'gitignore'
  | 'gleam'
  | 'glimmer'
  | 'glsl'
  | 'gn'
  | 'gnuplot'
  | 'go'
  | 'graphql'
  | 'gql'
  | 'groovy'
  | 'hack'
  | 'haml'
  | 'handlebars'
  | 'hbs'
  | 'haskell'
  | 'hs'
  | 'haxe'
  | 'hcl'
  | 'terraform'
  | 'tf'
  | 'tfvars'
  | 'hjson'
  | 'hlsl'
  | 'html'
  | 'html-derivative'
  | 'http'
  | 'hurl'
  | 'hxml'
  | 'hy'
  | 'imba'
  | 'ini'
  | 'java'
  | 'javascript'
  | 'js'
  | 'cjs'
  | 'mjs'
  | 'jinja'
  | 'jison'
  | 'json'
  | 'json5'
  | 'jsonc'
  | 'jsonl'
  | 'jsonnet'
  | 'jssm'
  | 'fsl'
  | 'jsx'
  | 'julia'
  | 'jl'
  | 'just'
  | 'justfile'
  | 'kdl'
  | 'kotlin'
  | 'kt'
  | 'kts'
  | 'kusto'
  | 'kql'
  | 'latex'
  | 'tex'
  | 'lean'
  | 'lean4'
  | 'less'
  | 'liquid'
  | 'llvm'
  | 'log'
  | 'logo'
  | 'lua'
  | 'luau'
  | 'makefile'
  | 'make'
  | 'markdown'
  | 'md'
  | 'marko'
  | 'matlab'
  | 'mdc'
  | 'mdx'
  | 'mermaid'
  | 'mmd'
  | 'mojo'
  | 'moonbit'
  | 'mbt'
  | 'mbti'
  | 'move'
  | 'narrat'
  | 'nar'
  | 'nextflow'
  | 'nf'
  | 'nginx'
  | 'nim'
  | 'nix'
  | 'nsis'
  | 'nushell'
  | 'nu'
  | 'objective-c'
  | 'objc'
  | 'ocaml'
  | 'odin'
  | 'openscad'
  | 'scad'
  | 'org'
  | 'pascal'
  | 'perl'
  | 'php'
  | 'pkl'
  | 'po'
  | 'pot'
  | 'potx'
  | 'polar'
  | 'postcss'
  | 'powerquery'
  | 'powershell'
  | 'ps'
  | 'ps1'
  | 'pwsh'
  | 'prisma'
  | 'prolog'
  | 'properties'
  | 'protobuf'
  | 'proto'
  | 'pug'
  | 'jade'
  | 'puppet'
  | 'purescript'
  | 'python'
  | 'py'
  | 'qml'
  | 'qmldir'
  | 'qss'
  | 'r'
  | 'racket'
  | 'raku'
  | 'perl6'
  | 'razor'
  | 'rbs'
  | 'ruby-signature'
  | 'reg'
  | 'regex'
  | 'regexp'
  | 'rel'
  | 'ron'
  | 'rosmsg'
  | 'rst'
  | 'ruby'
  | 'rb'
  | 'rust'
  | 'rs'
  | 'sas'
  | 'sass'
  | 'scala'
  | 'scheme'
  | 'scss'
  | 'sdbl'
  | '1c-query'
  | 'shaderlab'
  | 'shader'
  | 'shellsession'
  | 'console'
  | 'smalltalk'
  | 'smithy'
  | 'solidity'
  | 'soy'
  | 'closure-templates'
  | 'sparql'
  | 'splunk'
  | 'spl'
  | 'sql'
  | 'ssh-config'
  | 'stata'
  | 'stylus'
  | 'styl'
  | 'surrealql'
  | 'surql'
  | 'svelte'
  | 'swift'
  | 'system-verilog'
  | 'talonscript'
  | 'talon'
  | 'tasl'
  | 'tcl'
  | 'templ'
  | 'toml'
  | 'tsv'
  | 'tsx'
  | 'turtle'
  | 'twig'
  | 'typescript'
  | 'ts'
  | 'cts'
  | 'mts'
  | 'typespec'
  | 'tsp'
  | 'typst'
  | 'typ'
  | 'v'
  | 'vala'
  | 'vb'
  | 'vhdl'
  | 'vim'
  | 'viml'
  | 'vimscript'
  | 'vue'
  | 'vue-vine'
  | 'vyper'
  | 'vy'
  | 'wast'
  | 'wasm'
  | 'wenyan'
  | '文言'
  | 'wgsl'
  | 'wikitext'
  | 'mediawiki'
  | 'wiki'
  | 'wit'
  | 'wolfram'
  | 'wl'
  | 'xml'
  | 'xsl'
  | 'yaml'
  | 'yml'
  | 'zenscript'
  | 'zig'

export const bundledLanguagesInfo: BundledLanguageInfo[] = [
  {
    id: 'abap',
    name: 'ABAP',
    import: () => import('./langs/abap.ts'),
  },
  {
    id: 'actionscript-3',
    name: 'ActionScript 3',
    aliases: ['actionscript', 'as3'],
    import: () => import('./langs/actionscript-3.ts'),
  },
  {
    id: 'ada',
    name: 'Ada',
    import: () => import('./langs/ada.ts'),
  },
  {
    id: 'ahk',
    name: 'AutoHotkey',
    aliases: ['ahk1'],
    import: () => import('./langs/ahk.ts'),
  },
  {
    id: 'angular',
    name: 'Angular template',
    aliases: ['angular-html'],
    import: () => import('./langs/angular.ts'),
  },
  {
    id: 'apache',
    name: 'Apache HTTP Server config',
    import: () => import('./langs/apache.ts'),
  },
  {
    id: 'apex',
    name: 'Apex',
    import: () => import('./langs/apex.ts'),
  },
  {
    id: 'apl',
    name: 'APL',
    import: () => import('./langs/apl.ts'),
  },
  {
    id: 'applescript',
    name: 'AppleScript',
    import: () => import('./langs/applescript.ts'),
  },
  {
    id: 'ara',
    name: 'Ara',
    import: () => import('./langs/ara.ts'),
  },
  {
    id: 'asciidoc',
    name: 'AsciiDoc',
    aliases: ['adoc'],
    import: () => import('./langs/asciidoc.ts'),
  },
  {
    id: 'asm',
    name: 'Assembly',
    import: () => import('./langs/asm.ts'),
  },
  {
    id: 'astro',
    name: 'Astro',
    import: () => import('./langs/astro.ts'),
  },
  {
    id: 'awk',
    name: 'AWK',
    import: () => import('./langs/awk.ts'),
  },
  {
    id: 'ballerina',
    name: 'Ballerina',
    import: () => import('./langs/ballerina.ts'),
  },
  {
    id: 'bash',
    name: 'Bash',
    aliases: ['shellscript', 'sh', 'shell', 'zsh'],
    import: () => import('./langs/bash.ts'),
  },
  {
    id: 'batch',
    name: 'Windows batch file',
    aliases: ['bat', 'cmd'],
    import: () => import('./langs/batch.ts'),
  },
  {
    id: 'beancount',
    name: 'Beancount',
    import: () => import('./langs/beancount.ts'),
  },
  {
    id: 'berry',
    name: 'Berry',
    aliases: ['be'],
    import: () => import('./langs/berry.ts'),
  },
  {
    id: 'bibtex',
    name: 'BibTeX',
    import: () => import('./langs/bibtex.ts'),
  },
  {
    id: 'bicep',
    name: 'Bicep',
    import: () => import('./langs/bicep.ts'),
  },
  {
    id: 'bird2',
    name: 'BIRD 2',
    aliases: ['bird'],
    import: () => import('./langs/bird2.ts'),
  },
  {
    id: 'blade',
    name: 'Blade',
    import: () => import('./langs/blade.ts'),
  },
  {
    id: 'bsl',
    name: 'BSL',
    aliases: ['1c'],
    import: () => import('./langs/bsl.ts'),
  },
  {
    id: 'c3',
    name: 'C3',
    import: () => import('./langs/c3.ts'),
  },
  {
    id: 'cadence',
    name: 'Cadence',
    aliases: ['cdc'],
    import: () => import('./langs/cadence.ts'),
  },
  {
    id: 'cairo',
    name: 'Cairo',
    import: () => import('./langs/cairo.ts'),
  },
  {
    id: 'chapel',
    name: 'Chapel',
    aliases: ['chpl'],
    import: () => import('./langs/chapel.ts'),
  },
  {
    id: 'clarity',
    name: 'Clarity',
    import: () => import('./langs/clarity.ts'),
  },
  {
    id: 'clojure',
    name: 'Clojure',
    aliases: ['clj'],
    import: () => import('./langs/clojure.ts'),
  },
  {
    id: 'cmake',
    name: 'CMake',
    import: () => import('./langs/cmake.ts'),
  },
  {
    id: 'cobol',
    name: 'COBOL',
    import: () => import('./langs/cobol.ts'),
  },
  {
    id: 'codeowners',
    name: 'CODEOWNERS',
    import: () => import('./langs/codeowners.ts'),
  },
  {
    id: 'codeql',
    name: 'CodeQL',
    aliases: ['ql'],
    import: () => import('./langs/codeql.ts'),
  },
  {
    id: 'coffee',
    name: 'CoffeeScript',
    aliases: ['coffeescript'],
    import: () => import('./langs/coffee.ts'),
  },
  {
    id: 'common-lisp',
    name: 'Common Lisp',
    aliases: ['lisp'],
    import: () => import('./langs/common-lisp.ts'),
  },
  {
    id: 'coq',
    name: 'Coq',
    import: () => import('./langs/coq.ts'),
  },
  {
    id: 'cpp',
    name: 'C and C++',
    aliases: ['c++', 'c'],
    import: () => import('./langs/cpp.ts'),
  },
  {
    id: 'crystal',
    name: 'Crystal',
    import: () => import('./langs/crystal.ts'),
  },
  {
    id: 'csharp',
    name: 'C#',
    aliases: ['c#', 'cs'],
    import: () => import('./langs/csharp.ts'),
  },
  {
    id: 'css',
    name: 'CSS',
    import: () => import('./langs/css.ts'),
  },
  {
    id: 'csv',
    name: 'CSV',
    import: () => import('./langs/csv.ts'),
  },
  {
    id: 'cue',
    name: 'CUE',
    import: () => import('./langs/cue.ts'),
  },
  {
    id: 'cypher',
    name: 'Cypher',
    aliases: ['cql'],
    import: () => import('./langs/cypher.ts'),
  },
  {
    id: 'd',
    name: 'D',
    import: () => import('./langs/d.ts'),
  },
  {
    id: 'dart',
    name: 'Dart',
    import: () => import('./langs/dart.ts'),
  },
  {
    id: 'dax',
    name: 'DAX',
    import: () => import('./langs/dax.ts'),
  },
  {
    id: 'diff',
    name: 'Unified diff',
    import: () => import('./langs/diff.ts'),
  },
  {
    id: 'dockerfile',
    name: 'Dockerfile',
    aliases: ['docker'],
    import: () => import('./langs/dockerfile.ts'),
  },
  {
    id: 'dotenv',
    name: 'dotenv',
    import: () => import('./langs/dotenv.ts'),
  },
  {
    id: 'dream-maker',
    name: 'Dream Maker',
    import: () => import('./langs/dream-maker.ts'),
  },
  {
    id: 'edge',
    name: 'Edge',
    import: () => import('./langs/edge.ts'),
  },
  {
    id: 'elixir',
    name: 'Elixir',
    import: () => import('./langs/elixir.ts'),
  },
  {
    id: 'elm',
    name: 'Elm',
    import: () => import('./langs/elm.ts'),
  },
  {
    id: 'emacs-lisp',
    name: 'Emacs Lisp',
    aliases: ['elisp'],
    import: () => import('./langs/emacs-lisp.ts'),
  },
  {
    id: 'erb',
    name: 'ERB',
    import: () => import('./langs/erb.ts'),
  },
  {
    id: 'erlang',
    name: 'Erlang',
    aliases: ['erl'],
    import: () => import('./langs/erlang.ts'),
  },
  {
    id: 'fennel',
    name: 'Fennel',
    import: () => import('./langs/fennel.ts'),
  },
  {
    id: 'fish',
    name: 'fish',
    import: () => import('./langs/fish.ts'),
  },
  {
    id: 'fluent',
    name: 'Fluent',
    aliases: ['ftl'],
    import: () => import('./langs/fluent.ts'),
  },
  {
    id: 'fortran',
    name: 'Fortran',
    aliases: ['fortran-free-form', 'f90', 'f95', 'f03', 'f08', 'f18'],
    import: () => import('./langs/fortran.ts'),
  },
  {
    id: 'fsharp',
    name: 'F#',
    aliases: ['f#', 'fs'],
    import: () => import('./langs/fsharp.ts'),
  },
  {
    id: 'gdresource',
    name: 'Godot resource',
    aliases: ['tscn', 'tres'],
    import: () => import('./langs/gdresource.ts'),
  },
  {
    id: 'gdscript',
    name: 'GDScript',
    aliases: ['gd'],
    import: () => import('./langs/gdscript.ts'),
  },
  {
    id: 'gdshader',
    name: 'Godot shading language',
    import: () => import('./langs/gdshader.ts'),
  },
  {
    id: 'genie',
    name: 'Genie',
    import: () => import('./langs/genie.ts'),
  },
  {
    id: 'gherkin',
    name: 'Gherkin',
    import: () => import('./langs/gherkin.ts'),
  },
  {
    id: 'git-commit',
    name: 'Git commit message',
    import: () => import('./langs/git-commit.ts'),
  },
  {
    id: 'git-rebase',
    name: 'Git interactive rebase',
    import: () => import('./langs/git-rebase.ts'),
  },
  {
    id: 'gitignore',
    name: 'gitignore',
    import: () => import('./langs/gitignore.ts'),
  },
  {
    id: 'gleam',
    name: 'Gleam',
    import: () => import('./langs/gleam.ts'),
  },
  {
    id: 'glimmer',
    name: 'Glimmer (GJS and GTS)',
    import: () => import('./langs/glimmer.ts'),
  },
  {
    id: 'glsl',
    name: 'GLSL',
    import: () => import('./langs/glsl.ts'),
  },
  {
    id: 'gn',
    name: 'GN',
    import: () => import('./langs/gn.ts'),
  },
  {
    id: 'gnuplot',
    name: 'Gnuplot',
    import: () => import('./langs/gnuplot.ts'),
  },
  {
    id: 'go',
    name: 'Go',
    import: () => import('./langs/go.ts'),
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    aliases: ['gql'],
    import: () => import('./langs/graphql.ts'),
  },
  {
    id: 'groovy',
    name: 'Groovy',
    import: () => import('./langs/groovy.ts'),
  },
  {
    id: 'hack',
    name: 'Hack',
    import: () => import('./langs/hack.ts'),
  },
  {
    id: 'haml',
    name: 'Haml',
    import: () => import('./langs/haml.ts'),
  },
  {
    id: 'handlebars',
    name: 'Handlebars template',
    aliases: ['hbs'],
    import: () => import('./langs/handlebars.ts'),
  },
  {
    id: 'haskell',
    name: 'Haskell',
    aliases: ['hs'],
    import: () => import('./langs/haskell.ts'),
  },
  {
    id: 'haxe',
    name: 'Haxe',
    import: () => import('./langs/haxe.ts'),
  },
  {
    id: 'hcl',
    name: 'HCL',
    aliases: ['terraform', 'tf', 'tfvars'],
    import: () => import('./langs/hcl.ts'),
  },
  {
    id: 'hjson',
    name: 'Hjson',
    import: () => import('./langs/hjson.ts'),
  },
  {
    id: 'hlsl',
    name: 'HLSL',
    import: () => import('./langs/hlsl.ts'),
  },
  {
    id: 'html',
    name: 'HTML',
    aliases: ['html-derivative'],
    import: () => import('./langs/html.ts'),
  },
  {
    id: 'http',
    name: 'HTTP message',
    import: () => import('./langs/http.ts'),
  },
  {
    id: 'hurl',
    name: 'Hurl',
    import: () => import('./langs/hurl.ts'),
  },
  {
    id: 'hxml',
    name: 'HXML',
    import: () => import('./langs/hxml.ts'),
  },
  {
    id: 'hy',
    name: 'Hy',
    import: () => import('./langs/hy.ts'),
  },
  {
    id: 'imba',
    name: 'Imba',
    import: () => import('./langs/imba.ts'),
  },
  {
    id: 'ini',
    name: 'INI',
    import: () => import('./langs/ini.ts'),
  },
  {
    id: 'java',
    name: 'Java',
    import: () => import('./langs/java.ts'),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    aliases: ['js', 'cjs', 'mjs'],
    import: () => import('./langs/javascript.ts'),
  },
  {
    id: 'jinja',
    name: 'Jinja',
    import: () => import('./langs/jinja.ts'),
  },
  {
    id: 'jison',
    name: 'Jison',
    import: () => import('./langs/jison.ts'),
  },
  {
    id: 'json',
    name: 'JSON',
    import: () => import('./langs/json.ts'),
  },
  {
    id: 'json5',
    name: 'JSON5',
    import: () => import('./langs/json5.ts'),
  },
  {
    id: 'jsonc',
    name: 'JSONC',
    import: () => import('./langs/jsonc.ts'),
  },
  {
    id: 'jsonl',
    name: 'JSON Lines',
    import: () => import('./langs/jsonl.ts'),
  },
  {
    id: 'jsonnet',
    name: 'Jsonnet',
    import: () => import('./langs/jsonnet.ts'),
  },
  {
    id: 'jssm',
    name: 'JSSM',
    aliases: ['fsl'],
    import: () => import('./langs/jssm.ts'),
  },
  {
    id: 'jsx',
    name: 'JSX',
    import: () => import('./langs/jsx.ts'),
  },
  {
    id: 'julia',
    name: 'Julia',
    aliases: ['jl'],
    import: () => import('./langs/julia.ts'),
  },
  {
    id: 'just',
    name: 'just',
    aliases: ['justfile'],
    import: () => import('./langs/just.ts'),
  },
  {
    id: 'kdl',
    name: 'KDL',
    import: () => import('./langs/kdl.ts'),
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    aliases: ['kt', 'kts'],
    import: () => import('./langs/kotlin.ts'),
  },
  {
    id: 'kusto',
    name: 'Kusto Query Language',
    aliases: ['kql'],
    import: () => import('./langs/kusto.ts'),
  },
  {
    id: 'latex',
    name: 'LaTeX',
    aliases: ['tex'],
    import: () => import('./langs/latex.ts'),
  },
  {
    id: 'lean',
    name: 'Lean 4',
    aliases: ['lean4'],
    import: () => import('./langs/lean.ts'),
  },
  {
    id: 'less',
    name: 'Less',
    import: () => import('./langs/less.ts'),
  },
  {
    id: 'liquid',
    name: 'Liquid template',
    import: () => import('./langs/liquid.ts'),
  },
  {
    id: 'llvm',
    name: 'LLVM IR',
    import: () => import('./langs/llvm.ts'),
  },
  {
    id: 'log',
    name: 'Log file',
    import: () => import('./langs/log.ts'),
  },
  {
    id: 'logo',
    name: 'Logo',
    import: () => import('./langs/logo.ts'),
  },
  {
    id: 'lua',
    name: 'Lua',
    import: () => import('./langs/lua.ts'),
  },
  {
    id: 'luau',
    name: 'Luau',
    import: () => import('./langs/luau.ts'),
  },
  {
    id: 'makefile',
    name: 'Makefile',
    aliases: ['make'],
    import: () => import('./langs/makefile.ts'),
  },
  {
    id: 'markdown',
    name: 'Markdown',
    aliases: ['md'],
    import: () => import('./langs/markdown.ts'),
  },
  {
    id: 'marko',
    name: 'Marko',
    import: () => import('./langs/marko.ts'),
  },
  {
    id: 'matlab',
    name: 'MATLAB',
    import: () => import('./langs/matlab.ts'),
  },
  {
    id: 'mdc',
    name: 'MDC',
    import: () => import('./langs/mdc.ts'),
  },
  {
    id: 'mdx',
    name: 'MDX',
    import: () => import('./langs/mdx.ts'),
  },
  {
    id: 'mermaid',
    name: 'Mermaid',
    aliases: ['mmd'],
    import: () => import('./langs/mermaid.ts'),
  },
  {
    id: 'mojo',
    name: 'Mojo',
    import: () => import('./langs/mojo.ts'),
  },
  {
    id: 'moonbit',
    name: 'MoonBit',
    aliases: ['mbt', 'mbti'],
    import: () => import('./langs/moonbit.ts'),
  },
  {
    id: 'move',
    name: 'Move',
    import: () => import('./langs/move.ts'),
  },
  {
    id: 'narrat',
    name: 'Narrat',
    aliases: ['nar'],
    import: () => import('./langs/narrat.ts'),
  },
  {
    id: 'nextflow',
    name: 'Nextflow',
    aliases: ['nf'],
    import: () => import('./langs/nextflow.ts'),
  },
  {
    id: 'nginx',
    name: 'nginx',
    import: () => import('./langs/nginx.ts'),
  },
  {
    id: 'nim',
    name: 'Nim',
    import: () => import('./langs/nim.ts'),
  },
  {
    id: 'nix',
    name: 'Nix',
    import: () => import('./langs/nix.ts'),
  },
  {
    id: 'nsis',
    name: 'NSIS',
    import: () => import('./langs/nsis.ts'),
  },
  {
    id: 'nushell',
    name: 'Nushell',
    aliases: ['nu'],
    import: () => import('./langs/nushell.ts'),
  },
  {
    id: 'objective-c',
    name: 'Objective-C and Objective-C++',
    aliases: ['objc'],
    import: () => import('./langs/objective-c.ts'),
  },
  {
    id: 'ocaml',
    name: 'OCaml',
    import: () => import('./langs/ocaml.ts'),
  },
  {
    id: 'odin',
    name: 'Odin',
    import: () => import('./langs/odin.ts'),
  },
  {
    id: 'openscad',
    name: 'OpenSCAD',
    aliases: ['scad'],
    import: () => import('./langs/openscad.ts'),
  },
  {
    id: 'org',
    name: 'Org',
    import: () => import('./langs/org.ts'),
  },
  {
    id: 'pascal',
    name: 'Pascal',
    import: () => import('./langs/pascal.ts'),
  },
  {
    id: 'perl',
    name: 'Perl',
    import: () => import('./langs/perl.ts'),
  },
  {
    id: 'php',
    name: 'PHP',
    import: () => import('./langs/php.ts'),
  },
  {
    id: 'pkl',
    name: 'Pkl',
    import: () => import('./langs/pkl.ts'),
  },
  {
    id: 'po',
    name: 'PO',
    aliases: ['pot', 'potx'],
    import: () => import('./langs/po.ts'),
  },
  {
    id: 'polar',
    name: 'Polar',
    import: () => import('./langs/polar.ts'),
  },
  {
    id: 'postcss',
    name: 'PostCSS',
    import: () => import('./langs/postcss.ts'),
  },
  {
    id: 'powerquery',
    name: 'Power Query M',
    import: () => import('./langs/powerquery.ts'),
  },
  {
    id: 'powershell',
    name: 'PowerShell',
    aliases: ['ps', 'ps1', 'pwsh'],
    import: () => import('./langs/powershell.ts'),
  },
  {
    id: 'prisma',
    name: 'Prisma schema',
    import: () => import('./langs/prisma.ts'),
  },
  {
    id: 'prolog',
    name: 'Prolog',
    import: () => import('./langs/prolog.ts'),
  },
  {
    id: 'properties',
    name: 'Java properties',
    import: () => import('./langs/properties.ts'),
  },
  {
    id: 'protobuf',
    name: 'Protocol Buffers',
    aliases: ['proto'],
    import: () => import('./langs/protobuf.ts'),
  },
  {
    id: 'pug',
    name: 'Pug',
    aliases: ['jade'],
    import: () => import('./langs/pug.ts'),
  },
  {
    id: 'puppet',
    name: 'Puppet',
    import: () => import('./langs/puppet.ts'),
  },
  {
    id: 'purescript',
    name: 'PureScript',
    import: () => import('./langs/purescript.ts'),
  },
  {
    id: 'python',
    name: 'Python',
    aliases: ['py'],
    import: () => import('./langs/python.ts'),
  },
  {
    id: 'qml',
    name: 'QML',
    import: () => import('./langs/qml.ts'),
  },
  {
    id: 'qmldir',
    name: 'qmldir',
    import: () => import('./langs/qmldir.ts'),
  },
  {
    id: 'qss',
    name: 'Qt Style Sheets',
    import: () => import('./langs/qss.ts'),
  },
  {
    id: 'r',
    name: 'R',
    import: () => import('./langs/r.ts'),
  },
  {
    id: 'racket',
    name: 'Racket',
    import: () => import('./langs/racket.ts'),
  },
  {
    id: 'raku',
    name: 'Raku',
    aliases: ['perl6'],
    import: () => import('./langs/raku.ts'),
  },
  {
    id: 'razor',
    name: 'Razor',
    import: () => import('./langs/razor.ts'),
  },
  {
    id: 'rbs',
    name: 'RBS',
    aliases: ['ruby-signature'],
    import: () => import('./langs/rbs.ts'),
  },
  {
    id: 'reg',
    name: 'Windows Registry (.reg)',
    import: () => import('./langs/reg.ts'),
  },
  {
    id: 'regex',
    name: 'Regular expression',
    aliases: ['regexp'],
    import: () => import('./langs/regex.ts'),
  },
  {
    id: 'rel',
    name: 'Rel',
    import: () => import('./langs/rel.ts'),
  },
  {
    id: 'ron',
    name: 'RON',
    import: () => import('./langs/ron.ts'),
  },
  {
    id: 'rosmsg',
    name: 'ROS Interface',
    import: () => import('./langs/rosmsg.ts'),
  },
  {
    id: 'rst',
    name: 'reStructuredText',
    import: () => import('./langs/rst.ts'),
  },
  {
    id: 'ruby',
    name: 'Ruby',
    aliases: ['rb'],
    import: () => import('./langs/ruby.ts'),
  },
  {
    id: 'rust',
    name: 'Rust',
    aliases: ['rs'],
    import: () => import('./langs/rust.ts'),
  },
  {
    id: 'sas',
    name: 'SAS',
    import: () => import('./langs/sas.ts'),
  },
  {
    id: 'sass',
    name: 'Sass',
    import: () => import('./langs/sass.ts'),
  },
  {
    id: 'scala',
    name: 'Scala',
    import: () => import('./langs/scala.ts'),
  },
  {
    id: 'scheme',
    name: 'Scheme',
    import: () => import('./langs/scheme.ts'),
  },
  {
    id: 'scss',
    name: 'SCSS',
    import: () => import('./langs/scss.ts'),
  },
  {
    id: 'sdbl',
    name: '1C Query Language (SDBL)',
    aliases: ['1c-query'],
    import: () => import('./langs/sdbl.ts'),
  },
  {
    id: 'shaderlab',
    name: 'ShaderLab',
    aliases: ['shader'],
    import: () => import('./langs/shaderlab.ts'),
  },
  {
    id: 'shellsession',
    name: 'Shell session',
    aliases: ['console'],
    import: () => import('./langs/shellsession.ts'),
  },
  {
    id: 'smalltalk',
    name: 'Smalltalk',
    import: () => import('./langs/smalltalk.ts'),
  },
  {
    id: 'smithy',
    name: 'Smithy',
    import: () => import('./langs/smithy.ts'),
  },
  {
    id: 'solidity',
    name: 'Solidity',
    import: () => import('./langs/solidity.ts'),
  },
  {
    id: 'soy',
    name: 'Soy',
    aliases: ['closure-templates'],
    import: () => import('./langs/soy.ts'),
  },
  {
    id: 'sparql',
    name: 'SPARQL',
    import: () => import('./langs/sparql.ts'),
  },
  {
    id: 'splunk',
    name: 'Splunk SPL',
    aliases: ['spl'],
    import: () => import('./langs/splunk.ts'),
  },
  {
    id: 'sql',
    name: 'SQL',
    import: () => import('./langs/sql.ts'),
  },
  {
    id: 'ssh-config',
    name: 'OpenSSH config',
    import: () => import('./langs/ssh-config.ts'),
  },
  {
    id: 'stata',
    name: 'Stata',
    import: () => import('./langs/stata.ts'),
  },
  {
    id: 'stylus',
    name: 'Stylus',
    aliases: ['styl'],
    import: () => import('./langs/stylus.ts'),
  },
  {
    id: 'surrealql',
    name: 'SurrealQL',
    aliases: ['surql'],
    import: () => import('./langs/surrealql.ts'),
  },
  {
    id: 'svelte',
    name: 'Svelte',
    import: () => import('./langs/svelte.ts'),
  },
  {
    id: 'swift',
    name: 'Swift',
    import: () => import('./langs/swift.ts'),
  },
  {
    id: 'system-verilog',
    name: 'SystemVerilog',
    import: () => import('./langs/system-verilog.ts'),
  },
  {
    id: 'talonscript',
    name: 'TalonScript',
    aliases: ['talon'],
    import: () => import('./langs/talonscript.ts'),
  },
  {
    id: 'tasl',
    name: 'tasl',
    import: () => import('./langs/tasl.ts'),
  },
  {
    id: 'tcl',
    name: 'Tcl',
    import: () => import('./langs/tcl.ts'),
  },
  {
    id: 'templ',
    name: 'templ',
    import: () => import('./langs/templ.ts'),
  },
  {
    id: 'toml',
    name: 'TOML',
    import: () => import('./langs/toml.ts'),
  },
  {
    id: 'tsv',
    name: 'TSV',
    import: () => import('./langs/tsv.ts'),
  },
  {
    id: 'tsx',
    name: 'TSX',
    import: () => import('./langs/tsx.ts'),
  },
  {
    id: 'turtle',
    name: 'Turtle',
    import: () => import('./langs/turtle.ts'),
  },
  {
    id: 'twig',
    name: 'Twig',
    import: () => import('./langs/twig.ts'),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    aliases: ['ts', 'cts', 'mts'],
    import: () => import('./langs/typescript.ts'),
  },
  {
    id: 'typespec',
    name: 'TypeSpec',
    aliases: ['tsp'],
    import: () => import('./langs/typespec.ts'),
  },
  {
    id: 'typst',
    name: 'Typst',
    aliases: ['typ'],
    import: () => import('./langs/typst.ts'),
  },
  {
    id: 'v',
    name: 'V',
    import: () => import('./langs/v.ts'),
  },
  {
    id: 'vala',
    name: 'Vala',
    import: () => import('./langs/vala.ts'),
  },
  {
    id: 'vb',
    name: 'Visual Basic',
    import: () => import('./langs/vb.ts'),
  },
  {
    id: 'vhdl',
    name: 'VHDL',
    import: () => import('./langs/vhdl.ts'),
  },
  {
    id: 'vim',
    name: 'Vim script',
    aliases: ['viml', 'vimscript'],
    import: () => import('./langs/vim.ts'),
  },
  {
    id: 'vue',
    name: 'Vue',
    import: () => import('./langs/vue.ts'),
  },
  {
    id: 'vue-vine',
    name: 'Vue Vine',
    import: () => import('./langs/vue-vine.ts'),
  },
  {
    id: 'vyper',
    name: 'Vyper',
    aliases: ['vy'],
    import: () => import('./langs/vyper.ts'),
  },
  {
    id: 'wast',
    name: 'WebAssembly text format',
    aliases: ['wasm'],
    import: () => import('./langs/wast.ts'),
  },
  {
    id: 'wenyan',
    name: 'Wenyan',
    aliases: ['文言'],
    import: () => import('./langs/wenyan.ts'),
  },
  {
    id: 'wgsl',
    name: 'WGSL',
    import: () => import('./langs/wgsl.ts'),
  },
  {
    id: 'wikitext',
    name: 'Wikitext',
    aliases: ['mediawiki', 'wiki'],
    import: () => import('./langs/wikitext.ts'),
  },
  {
    id: 'wit',
    name: 'WIT',
    import: () => import('./langs/wit.ts'),
  },
  {
    id: 'wolfram',
    name: 'Wolfram Language',
    aliases: ['wl'],
    import: () => import('./langs/wolfram.ts'),
  },
  {
    id: 'xml',
    name: 'XML',
    aliases: ['xsl'],
    import: () => import('./langs/xml.ts'),
  },
  {
    id: 'yaml',
    name: 'YAML',
    aliases: ['yml'],
    import: () => import('./langs/yaml.ts'),
  },
  {
    id: 'zenscript',
    name: 'ZenScript',
    import: () => import('./langs/zenscript.ts'),
  },
  {
    id: 'zig',
    name: 'Zig',
    import: () => import('./langs/zig.ts'),
  },
]
