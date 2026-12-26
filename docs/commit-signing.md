# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.

# Signing your commits (proof of authorship)

Commit signing is the real version of a "secret key" for a project like this. Your
**private** key never leaves your computer; every commit you make carries a
signature made with it, so anyone can verify that **you** wrote that commit and
that nobody altered it afterwards. GitHub shows a green **Verified** badge on
signed commits. This, together with the `LICENSE` file, is what actually protects
your authorship — far better than anything hidden in the code, which is all public.

You only need to set this up once per computer. Do it for Thai Lab, Latin Lab and
Linux Lab (the setting below is global, so it covers all of them at once).

## One-time setup (Windows, in Git Bash)

1. **Make a signing key** (skip if you already have an SSH key you want to use):

   ```
   ssh-keygen -t ed25519 -C "Jonathan Philip Mayo signing key" -f ~/.ssh/thai_lab_sign
   ```

   Give it a passphrase when asked. This creates a private key
   (`thai_lab_sign`) and a public key (`thai_lab_sign.pub`). **Never share the
   private one.**

2. **Tell Git to sign with it:**

   ```
   git config --global gpg.format ssh
   git config --global user.signingkey ~/.ssh/thai_lab_sign.pub
   git config --global commit.gpgsign true
   git config --global tag.gpgsign true
   git config --global user.name "Jonathan Philip Mayo"
   git config --global user.email "YOUR_GITHUB_EMAIL"
   ```

   Use the same email your GitHub account uses, or GitHub can't match the commit
   to you.

3. **Add the public key to GitHub as a _signing_ key:**
   GitHub → your avatar → **Settings** → **SSH and GPG keys** → **New SSH key** →
   set **Key type: Signing Key** → paste the contents of `thai_lab_sign.pub`
   (open it with `cat ~/.ssh/thai_lab_sign.pub`).

   > A signing key and an authentication (push) key are separate on GitHub, even
   > if it's the same key file. If you also push over SSH, add it a second time
   > with Key type **Authentication Key**.

4. **Commit as usual.** From now on every commit is signed. On GitHub the commit
   shows a **Verified** badge. To confirm locally:

   ```
   git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
   echo "YOUR_GITHUB_EMAIL $(cat ~/.ssh/thai_lab_sign.pub)" >> ~/.ssh/allowed_signers
   git log --show-signature -1
   ```

## Keep the key safe

- Back up the private key somewhere only you control. If you lose it you just make
  a new one and replace it on GitHub — past signatures stay valid.
- If it ever leaks, delete it from GitHub (Settings → SSH and GPG keys) and make a
  new one. Nobody can forge your past commits without the private key.

## Sub-developers, later

When you add another developer, they do these same steps with **their own** key
and **their own** GitHub account. Their commits are then signed by them —
provable and separate from yours — and they contribute through pull requests that
you approve or reject. You stay the owner, so you can revert or remove anything
they push. (That access-control setup is a separate step for when you add people;
ask for it when you're ready.)
