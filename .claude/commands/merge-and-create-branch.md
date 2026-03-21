Perform the following steps in order:

1. **Commit any uncommitted changes** in the current branch. Inspect the staged and unstaged changes, then craft a suitable commit message following Conventional Commits format based on the actual code changes. Stage all relevant modified files and commit them.

2. **Merge the current branch into `$1`** (the first argument). Switch to the `$1` branch and merge the topic branch. Resolve any merge conflicts that arise.

3. **Delete the former topic branch** from both the local and remote repositories.

4. **Create and check out a new branch** named `$2` (the second argument).
