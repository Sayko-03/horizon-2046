# Agent instructions — HORIZON 2046

Read PROJECT_CONTEXT.md and TASKS.md before changing code. These files are the shared handoff between ChatGPT, Codex and human contributors.

- Work on a dedicated feature branch; fetch current remote changes first. Never force-push or merge into main without team approval.
- Inspect the existing implementation and preserve functional features. Do not replace the entire project with an unrelated template.
- Main priority: a continuous first-person 3D museum with click-to-walk navigation and high-quality architecture, not a traditional page with floating 3D objects.
- Use React, Vite, Three.js, React Three Fiber and Drei; justify any new dependency. Keep costs at zero.
- Keep UI unobtrusive; maintain keyboard controls, accessible 2D catalog, reduced-motion options and clear historical versus fictional labels.
- Use original or redistribution-compatible free assets only; record source, author and license. Do not copy proprietary assets from the reference site.
- Never commit credentials, .env files, node_modules, build outputs or local backups.
- Keep partner challenge integration modular; verify official requirements before implementation. Do not claim simulated functionality meets challenge requirements.
- Run npm ci, npm run build, npm run lint as appropriate; test actual browser interactions if possible. Report what was and was not tested and any remaining warnings.
- Update TASKS.md and record meaningful commits; report the branch and commit/PR for handoff. Do not imply that changes in cloud are present on local PCs until pulled.

## Environment
Node 24 recommended. Use npm.cmd on Windows PowerShell if execution policy blocks npm.ps1. Start with npm run dev. Existing repo is Sayko-03/horizon-2046.
