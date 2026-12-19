# AI Coding Security Routine

A simple routine for using AI coding tools without needing to be a security expert. It reduces risk; it cannot prove that a computer, account, repository, or dependency is completely safe.

## The short version

1. Keep passwords, API keys, recovery codes, and private tokens out of AI chats and source code.
2. Let an AI work only on a repository you recognize and changes you asked for.
3. Review the actual changed files before accepting, merging, or publishing.
4. Stop if you see an unexpected login, file, dependency, script, permission change, or deployment.
5. If a secret may have been exposed, revoke or rotate that specific credential and check where it was used.

## Routine checklist

| When                                           | Do this                                                                                                                                                                                                                                                                                                                                                                                                  | Stop and ask for help if…                                                                                                                                     |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **At the start of each work session**          | Confirm the project and branch shown by Builder are the ones you intended. Keep secret values in the hosting provider’s secret settings—not in chat, source files, screenshots, or copied terminal output.                                                                                                                                                                                               | The project, branch, account, or requested task is unfamiliar.                                                                                                |
| **Before asking an agent to work**             | Give it one specific task. Ask it not to install packages, change secrets, run migrations, deploy, or push unless you explicitly approve that action. Don’t ask it to run code from an unfamiliar repository or attachment.                                                                                                                                                                              | It asks for a password/token, or wants broad access unrelated to the task.                                                                                    |
| **While it works**                             | Review proposed changes in small steps. Ask what each unexpected change is for. Keep a known-good version through normal project history/backups.                                                                                                                                                                                                                                                        | New files, network calls, permissions, or behavior appear without a clear reason.                                                                             |
| **Before accepting or publishing each change** | Check the full changed-file list **and the contents** of the changes. Confirm the task is complete, tests/typecheck pass where appropriate, and no secret was added. Review package changes and install/build scripts especially carefully.                                                                                                                                                              | You cannot explain a change, tests fail, or a secret, deployment, workflow, or access-control change is unexpected. Don’t approve it just because tests pass. |
| **Monthly (about 10 minutes)**                 | Review GitHub sign-ins/security log, two-factor authentication, active sessions, authorized OAuth apps and installed GitHub Apps. Review who can access the repository, hosting account, and Supabase project. Check that required CI checks, Dependabot alerts, and secret-scanning settings are still enabled where available. Remove only access you recognize as unnecessary. Confirm backups exist. | You see an unfamiliar person, app, login, token, deploy, or permission change. Record what you saw and investigate before removing evidence.                  |
| **Quarterly, or before a major launch**        | Confirm you can restore a backup or redeploy a known-good version. Review who holds production access and whether each person still needs it.                                                                                                                                                                                                                                                            | You have no known-good backup or cannot identify who can change production.                                                                                   |
| **Only if something seems wrong**              | Follow the incident steps below.                                                                                                                                                                                                                                                                                                                                                                         | Don’t keep using the suspect credential or publish the suspect change while you investigate.                                                                  |

## Before publishing: the five-minute review

Use the Builder change list or pull request. For every changed file, ask: **“Was this needed for the task, and can I explain it?”**

Pay extra attention to:

- `package.json` and lockfiles: new packages, package sources, and `preinstall`, `install`, `postinstall`, or `prepare` scripts.
- `.github/workflows/`, deployment files, build scripts, and permission settings.
- Agent/editor instructions such as `AGENTS.md`, `.cursorrules`, `.cursor/`, or similar files.
- Authentication, database policies, migrations, environment-variable names, and server routes.
- Unexpected outbound URLs, code that runs shell commands, obfuscated/minified additions, or files unrelated to the requested change.

These are **review prompts, not proof of malware**: legitimate work can change these files. Ask why before accepting anything you didn’t expect. Never paste a token into a prompt to ask an AI whether it is valid.

A green light means you understand the changes, they match the request, no unexplained sensitive files or secrets were added, and relevant checks pass. Passing tests alone is not a security clearance. If any part is unclear, pause and ask a trusted developer or your hosting/provider support contact.

## Safe checks you can run

Only run project commands after you trust the repository and have checked what the command does. Tests and builds execute project code; they are not read-only malware scans.

For this project, the existing checks are:

- `npm run typecheck` — checks TypeScript types.
- `npm test` — runs the project’s tests.
- `npm --prefix functions run build` — compiles the Cloud Functions TypeScript; it requires the functions dependencies to be installed.
- `git diff --check` — checks a Git diff for whitespace problems; it does not check security.

A dependency advisory check, if available in your environment, can identify some known vulnerable package versions. It cannot prove a package is benign or detect every malicious change. Don’t run automatic dependency “fix” commands without reviewing their proposed changes. Do not upload private source code or secrets to an unapproved public scanning service.

## What this repository automates

This repository includes three guardrails:

- `AGENTS.md` gives AI tools project-specific safety instructions. It is guidance, not a technical lock: an agent can ignore it.
- `.github/workflows/ci.yml` runs typecheck, tests, and the Cloud Functions build for pull requests targeting `main`, and for pushes to `main`. It uses read-only repository permissions and installs from the checked-in lockfiles. A green result means those checks passed; it does not mean the change is secure.
- `.github/dependabot.yml` asks GitHub to propose weekly dependency updates for the root project, `functions`, and GitHub Actions. Dependabot proposes changes; it does not approve or merge them.

### One-time GitHub settings you still need

These settings cannot be switched on by those files alone:

1. **Require CI before merging:** after the workflow has run once, open the repository’s **Settings → Branches** (or branch rules/rulesets), protect `main`, and require the `checks` status check to pass. Without this setting, CI reports failures but does not block a merge. Consider requiring a pull request too; only require an approval if another reviewer is available to provide it.
2. **Enable dependency alerts:** in repository **Settings → Code security and analysis**, enable Dependabot alerts if offered. The YAML file requests update pull requests; alerts are a separate setting and both cover known advisories only.
3. **Enable secret scanning/push protection if available:** use the same code-security settings. Availability depends on the repository and organization plan/settings. Push protection catches supported patterns on covered push paths; it cannot detect every secret or erase one already exposed elsewhere. If GitHub blocks a push, do not bypass it just to get the change through—remove the secret and rotate it if it was real.

Do not turn on automatic merging for dependency or AI-generated changes as part of this routine. Review each proposed change and keep a human responsible for publishing. If your repository’s default branch is not `main`, update the workflow target and protection rule to match it.

## If you find a suspicious change or exposed secret

1. **Pause.** Don’t merge, publish, run the suspicious script, or paste the secret into chat.
2. **Save the facts safely.** Note the time, account, branch/commit, changed file, and what looked wrong. Do not copy the secret into notes or screenshots.
3. **Secure the affected account.** From the official provider website, review recent activity and active sessions. Revoke an unfamiliar app/session or exposed token using that provider’s official controls. If you can’t tell what a credential does, ask the workspace or provider administrator before revoking it; a workspace integration may stop working.
4. **Rotate only affected credentials.** If a database or hosting secret may have leaked, replace it in the provider’s secret settings, update the application configuration, and redeploy as needed. Do not put the replacement value in source code or chat. Ask an administrator if the key’s dependencies are unclear.
5. **Check for use.** Review repository activity, provider audit/security logs, and deployment history from before and after the suspected exposure. Contact the provider or a trusted security professional if you see unauthorized access or cannot contain it.
6. **Recover from a known-good version.** Have a trusted person review or restore the code before publishing again. Don’t erase logs or delete suspicious files before recording what happened.

## A note about GitHub tokens and Builder

GitHub documents that GitHub App installation access tokens expire after one hour. That fact alone does **not** identify who created a particular token found in a local Git URL, prove the token is still valid, or prove the workspace is safe. Builder’s Git-provider documentation explains repository connections but does not establish that every `ghs_` token in `.git/config` is Builder-generated. If you find one, don’t share it; ask your workspace/GitHub integration administrator to confirm its source and whether it should be revoked or refreshed.

A security log is useful evidence, but an empty or familiar-looking log cannot prove that no compromise occurred. Likewise, a branch being ahead of a remote, a clean test run, or no malware-scanner alert is not by itself proof of an attack or proof of safety.

## Copy-paste prompt for a cautious review

> Review only the changes for my requested task. First list every changed file and summarize what changed in plain language. Flag anything unrelated or unexpected, especially dependencies, install/build scripts, agent instructions, workflows, secrets, permissions, migrations, and outbound network calls. Do not display secret values. Do not install packages, run unfamiliar code, change files, alter credentials, run migrations, deploy, push, or merge. Do not claim the project is “safe” or “malware-free.” If a check requires executing project code, explain that first and ask me before running it. End with: what I should review, what checks passed or were not run, and any remaining uncertainty.

## Official references

- [GitHub: Authenticate as a GitHub App installation](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation)
- [GitHub: Token expiration and revocation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/token-expiration-and-revocation)
- [GitHub: Reviewing your security log](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-security-log)
- [GitHub: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub: About push protection](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)
- [GitHub: Dependabot alerts](https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts)
- [GitHub: Dependabot configuration options](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file)
- [Builder: AGENTS.md](https://www.builder.io/c/docs/agents-md)
- [Builder: Connect Git providers to Projects](https://www.builder.io/c/docs/projects-git-providers)
