# Fresh 2 CSS module issue in `_layout.tsx`.

This repository is a simile reproduction of an issue where CSS modules are not working as expected in `_layout.tsx` in Fresh 2.2.0. It is likely similar to what has already been reported in https://github.com/denoland/fresh/issues/3633.

## System and software information

- macOS Sequoia 15.6.1
- Fresh 2.2.0

## Steps to see the issue

1. `deno run dev`
2. Observer that styles in CSS modules is working on the home page.
3. Navigate to `/page-a`.
4. Observer that styles in CSS modules is working on the home page.
5. Navigate to `page-b`, where styles are applied through CSS modules in `_layout.tsx`.
6. **Observe that styles fail to load**.
7. Stop the server.
8. `deno run build`.
9. Observe that the project fails to build.

```
error during build:
[fresh:server_entry] No such file or directory (os error 2): rename '/Users/honie/projects/fresh-2-layout-css-module-issue/_fresh/server/assets/server-entry-NGof00hW.css' -> '/Users/honie/projects/fresh-2-layout-css-module-issue/_fresh/client/assets/server-entry-NGof00hW.css'
    at async Object.rename (ext:deno_fs/30_fs.js:272:3)
    at async https://jsr.io/@fresh/plugin-vite/1.0.8/src/plugins/server_entry.ts:145:9
    at async Promise.all (index 2)
    at async Object.writeBundle (https://jsr.io/@fresh/plugin-vite/1.0.8/src/plugins/server_entry.ts:141:26)
    at async Promise.all (index 0)
    at async PluginDriver.hookParallel (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/rollup@4.53.2/node_modules/rollup/dist/es/shared/node-entry.js:22347:9)
    at async /Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/rollup@4.53.2/node_modules/rollup/dist/es/shared/node-entry.js:23431:13
    at async catchUnfinishedHookActions (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/rollup@4.53.2/node_modules/rollup/dist/es/shared/node-entry.js:22791:16)
    at async buildEnvironment (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/vite@7.2.2_1/node_modules/vite/dist/node/chunks/config.js:34162:64)
    at async Object.build (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/vite@7.2.2_1/node_modules/vite/dist/node/chunks/config.js:34519:19)
    at async Promise.all (index 0)
    at async Object.buildApp (https://jsr.io/@fresh/plugin-vite/1.0.8/src/mod.ts:123:15)
    at async Object.buildApp (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/vite@7.2.2_1/node_modules/vite/dist/node/chunks/config.js:34515:38)
    at async CAC.<anonymous> (/Users/honie/projects/fresh-2-layout-css-module-issue/node_modules/.deno/vite@7.2.2_1/node_modules/vite/dist/node/cli.js:629:3)
```

10. To get the project to build, it appears that only one CSS module import is "allowed". That is, the project will build after removing any two of the three CSS module imports in `/routes/index.tsx`, `/routes/page-a/index.tsx`, and `/routes/page-b/_layout.tsx`.