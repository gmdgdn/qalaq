# Push to GitHub - Quick Guide

## If You Already Have a GitHub Repository

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## If You Need to Create a New Repository

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `2l2-anxiety` (or your preferred name)
3. Description: "2L2 - قلق | Anxiety Relief Tools - PWA"
4. **Keep it Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### Step 2: Push Your Code

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/2l2-anxiety.git
git branch -M main
git push -u origin main
```

## What Will Be Pushed

Your repository will include:
- ✅ Complete Nuxt 3 PWA application
- ✅ Blog system with @nuxt/content
- ✅ Panic mode & Journal features
- ✅ Floating FAB component
- ✅ 2L2 branding and icons
- ✅ i18n support (Arabic + English)
- ✅ Dark mode
- ✅ All documentation
- ✅ Cloudflare Pages configuration

## After Pushing

Once pushed, you can:

1. **Connect to Cloudflare Pages:**
   - Go to https://dash.cloudflare.com/
   - Workers & Pages → Create application → Pages
   - Connect to Git → Select your repository
   - Configure build settings (see CLOUDFLARE_DEPLOYMENT.md)

2. **Enable GitHub Actions** (optional):
   - Auto-deploy on push
   - Run tests
   - Check code quality

3. **Invite Collaborators** (optional):
   - Settings → Collaborators
   - Add team members

## Troubleshooting

### Authentication Required

If you get an authentication error:

**Option A: Use Personal Access Token (Recommended)**
1. Go to https://github.com/settings/tokens
2. Generate new token (classic)
3. Select scopes: `repo` (all)
4. Copy the token
5. When pushing, use token as password

**Option B: Use SSH**
```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub: https://github.com/settings/keys

# Change remote to SSH
git remote set-url origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Large Files Warning

If you get warnings about large files:
- Check `.gitignore` includes `node_modules/`, `.nuxt/`, `.output/`
- These are already ignored in your project

### Push Rejected

If push is rejected:
```bash
# Force push (only if you're sure)
git push -u origin main --force
```

## Next Steps

After successful push:
1. ✅ Verify files on GitHub
2. ✅ Check repository settings
3. ✅ Connect to Cloudflare Pages
4. ✅ Deploy your site!

---

**Ready to push?** Just replace the placeholders with your GitHub info and run the commands!
