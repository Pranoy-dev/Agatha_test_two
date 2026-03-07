# GitHub setup – agent reference

Use this when pushing, pulling, or answering questions about this repo.

## Repo identity

| Field | Value |
|-------|--------|
| **Repository** | [Agatha_test_two](https://github.com/Pranoy-dev/Agatha_test_two) |
| **Clone URL** | `https://github.com/Pranoy-dev/Agatha_test_two.git` |
| **Default branch** | `main` |
| **Remote name** | `origin` |

## Workspace layout (important for agents)

- **This project’s git root is the `testdemo/` folder.**  
  The Next.js app (app/, components/, lib/, etc.) and the `.git` used for Agatha_test_two live inside `testdemo/`.

- **Parent folder (“Test demo”)** may also have a `.git` and track other things (e.g. `master`).  
  **Do not use the parent repo for Agatha_test_two.** Always run git commands from **`testdemo/`** when working with this GitHub repo.

## Commands to use from this repo

From the **`testdemo/`** directory:

```bash
# Status / branch
git status
git branch   # expect: main

# Remote (should point to Agatha_test_two)
git remote -v
# origin  https://github.com/Pranoy-dev/Agatha_test_two.git (fetch)
# origin  https://github.com/Pranoy-dev/Agatha_test_two.git (push)

# Push to GitHub
git add -A
git commit -m "Your message"
git push origin main
```

## Summary for agents

- **Repo:** `https://github.com/Pranoy-dev/Agatha_test_two.git`
- **Branch:** `main`
- **Git root:** always use the **`testdemo/`** directory for commit/push/pull for this repo.
- **Remote:** `origin` → Agatha_test_two.
