# Publish this portfolio on your existing GitHub repository

Repository: https://github.com/Casey-Otieno/caseyotieno.github.io
Website after GitHub Pages deployment: https://casey-otieno.github.io/caseyotieno.github.io/

The GitHub repository page always displays files. GitHub Pages turns the HTML, CSS and JavaScript into the public website at the separate website address above.

## 1. Preview and copy the redesign

1. Extract the updated ZIP into a fresh folder, such as `CaseyPortfolioRedesign`.
2. Open the extracted `casey-portfolio/index.html` in your browser. No installation is needed.
3. Copy the contents of that extracted `casey-portfolio` folder into your existing folder:
   `C:\Users\USER\Desktop\CaseyPortfolio\casey-portfolio`
4. Replace the matching website files when Windows asks. Preserve your existing `.git` folder. Do not copy an extra parent folder into the repository.

The existing local repository should now have `index.html`, `styles.css`, `script.js`, `resume.html`, `assets` and `projects` directly in its root.

## 2. Commit the redesign

Open PowerShell and run these commands one at a time:

```powershell
Set-Location "C:\Users\USER\Desktop\CaseyPortfolio\casey-portfolio"
git status
git remote set-url origin https://github.com/Casey-Otieno/caseyotieno.github.io.git
git add .
git diff --cached --stat
git commit -m "Redesign AI and ML engineering portfolio"
```

Review `git status` and the change summary before committing. If Git reports an unfinished merge, resolve that merge before creating a new commit.

## 3. Integrate the remote history and push

Your earlier push was rejected because the remote contains commits that your local repository does not have. If you have not already resolved that rejection, run:

```powershell
git pull origin main --no-rebase --allow-unrelated-histories --no-edit
```

If this succeeds, run:

```powershell
git push -u origin main
```

If Git reports conflicts, stop before pushing. Run `git status` to see the affected files, resolve each conflict in your editor, then `git add` the resolved files and `git commit --no-edit`. After the merge is complete, push. Do not force-push over the remote work.

If a push is rejected again, fetch and review the new remote changes before proceeding. Do not repeat `git init` or `git remote add` in this existing checkout.

## 4. Enable GitHub Pages

Open https://github.com/Casey-Otieno/caseyotieno.github.io/settings/pages while signed in to your GitHub account.

Under **Build and deployment**:

1. Source: **Deploy from a branch**.
2. Branch: **main**.
3. Folder: **/ (root)**.
4. Click **Save**.

Wait for the Pages deployment to succeed. Check the repository's **Actions** tab and the status in **Settings → Pages** if it fails. Once deployment succeeds, use the website link shown by GitHub:

https://casey-otieno.github.io/caseyotieno.github.io/

If you see a 404, confirm that the push succeeded, that `index.html` is at the repository root, and that Pages is publishing from the same branch and folder. If the old design appears, try a hard refresh with `Ctrl+F5` after the deployment completes.

Keep your existing repository name. The username includes a hyphen; the existing repository name does not. That is why this is a project-site address with a repository path.

## 5. Add the portfolio link to your GitHub profile

On your repository page, click the gear beside **About**, then add the live website address to the **Website** field. You can also add it to your GitHub profile's website field.

For a profile README, copy `extras/PROFILE_README.md` into the root `README.md` of a separate public repository named `Casey-Otieno`.

## Future updates

Edit the local website files, check them in your browser, then:

```powershell
git add .
git diff --cached
git commit -m "Update portfolio"
git push
```

## Official publishing guidance

https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
