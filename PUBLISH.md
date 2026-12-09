# Publish your portfolio

These instructions use **Windows PowerShell** and the GitHub username **Casey-Otieno**. They prepare a new personal-site repository and do not require GitHub CLI.

## 1. Create the repository

1. Sign in to your GitHub account and open https://github.com/new.
2. Name the repository **`Casey-Otieno.github.io`**. Include the hyphen.
3. Choose **Public**.
4. Leave **Add README**, **Add .gitignore** and **Choose a license** unselected. The repository should start empty.
5. Click **Create repository**.

If this exact repository already exists when you publish, stop before using the new-repository commands. Clone it and copy the site files into that checkout, then review the changes. Do not force-push over an existing repository.

## 2. Extract the download

Save `Casey_Otieno_GitHub_Portfolio.zip` in Downloads, then open PowerShell and run:

```powershell
Expand-Archive -LiteralPath "$HOME\Downloads\Casey_Otieno_GitHub_Portfolio.zip" -DestinationPath "$HOME\Desktop\CaseyPortfolio"
Set-Location "$HOME\Desktop\CaseyPortfolio\casey-portfolio"
```

Use your actual download path if Windows saved it somewhere else or added a suffix to the filename. If you already extracted the ZIP manually, open PowerShell in the folder containing `index.html` instead.

If the extraction destination already exists, use a fresh destination name and adjust `Set-Location` to match. If Desktop is redirected to OneDrive, use your actual Desktop path or any writable folder.

## 3. Commit and push

Check Git is installed:

```powershell
git --version
```

If needed, install Git from https://git-scm.com/downloads, then reopen PowerShell in the portfolio folder.

Run these commands one at a time:

```powershell
git init -b main
git config user.name "Casey Otieno"
git config user.email "case4153@gmail.com"
git add .
git status
git commit -m "Build data science and AI portfolio"
git remote add origin https://github.com/Casey-Otieno/Casey-Otieno.github.io.git
git push -u origin main
```

Complete GitHub's sign-in prompt if one appears. GitHub does not accept your ordinary account password for HTTPS Git authentication; use the browser sign-in flow supplied by Git Credential Manager or your existing approved Git authentication setup. Do not paste a token into the repository or these files.

The name and email commands affect only this local repository. You can use a GitHub-verified privacy email instead if that is your usual commit identity.

## 4. Enable the website

In the new repository:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **main** and **/ (root)**.
4. Click **Save**.

After deployment, open:

**https://casey-otieno.github.io/**

GitHub says publishing can take up to 10 minutes. If the page is not ready, check **Actions** and the status shown in **Settings → Pages**. The repository should contain `index.html` at its root, not inside an extra `casey-portfolio` subfolder.

## 5. Future updates

Edit your files locally, preview them, then run:

```powershell
git add .
git diff --cached
git commit -m "Update portfolio content"
git push
```

If a push is rejected because the remote has new commits, do not force-push. First review and integrate the remote changes.

## Optional: add the GitHub profile summary

1. Create a separate public repository called **`Casey-Otieno`**.
2. Add a root file called **`README.md`**.
3. Paste the contents of `extras/PROFILE_README.md` into it.
4. Commit the file.

This adds a professional introduction to the GitHub profile. It is separate from publishing the website.

## Optional: use an existing empty portfolio repository

If you decide to use the older **`caseyotieno.github.io`** repository instead, clone it rather than using `git init` or `git remote add`:

```powershell
Set-Location "$HOME\Desktop"
git clone https://github.com/Casey-Otieno/caseyotieno.github.io.git existing-portfolio
```

Copy the contents of `casey-portfolio` into `existing-portfolio`, excluding any `.git` folder. Open PowerShell in the checkout, review `git status`, commit and push. A repository whose name does not match `Casey-Otieno.github.io` normally uses a project-site URL rather than the root personal-site URL. Update the site URL in HTML metadata if you use a different publishing address.

## Official guidance

- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme
