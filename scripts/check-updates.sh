#!/usr/bin/env bash
#
# check-updates.sh — compare the installed @deepak17112000/ui against the latest
# release tag and optionally upgrade. Safe to run from any consuming project root.
#
# Usage: bash scripts/check-updates.sh
#
set -uo pipefail

PKG="@deepak17112000/ui"
REPO_URL="https://github.com/deepak17112000/Infozech-UI-library.git"
INSTALLED_PKG_JSON="node_modules/${PKG}/package.json"

# 1. Read the installed version ------------------------------------------------
if [ ! -f "$INSTALLED_PKG_JSON" ]; then
  echo "❌ ${PKG} is not installed (no ${INSTALLED_PKG_JSON})."
  echo "   Install it first, e.g.: npm install ${PKG}"
  exit 1
fi

current="$(node -p "require('./${INSTALLED_PKG_JSON}').version" 2>/dev/null)"
if [ -z "${current}" ]; then
  echo "❌ Could not read the installed version from ${INSTALLED_PKG_JSON}."
  exit 1
fi
echo "📦 Installed: ${PKG}@${current}"

# 2. Fetch the latest tag from the remote (handle no-git / network errors) -----
if ! command -v git >/dev/null 2>&1; then
  echo "⚠️  git is not available — cannot check for updates."
  exit 0
fi

# 5s connection timeout so a network hang doesn't block the script.
latest_ref="$(GIT_TERMINAL_PROMPT=0 \
  git -c http.connectTimeout=5 ls-remote --tags --refs --sort='-v:refname' \
  "${REPO_URL}" 2>/dev/null | head -n1)"

if [ -z "${latest_ref}" ]; then
  echo "⚠️  Could not reach ${REPO_URL} (no network, no access, or no tags)."
  echo "   You are on ${current}. Try again when you have connectivity."
  exit 0
fi

latest="$(echo "${latest_ref}" | sed -E 's#.*/tags/v?##')"
echo "🌐 Latest released: v${latest}"

# 3. Compare ------------------------------------------------------------------
if [ "${current}" = "${latest}" ]; then
  echo "✅ You are already on the latest version."
  exit 0
fi

echo ""
echo "⬆️  An update is available: ${current} → ${latest}"
echo "   Review the changelog before upgrading:"
echo "   https://github.com/deepak17112000/Infozech-UI-library/blob/v${latest}/CHANGELOG.md"
echo ""

# 4. Prompt (default: no) -----------------------------------------------------
read -r -p "Upgrade now? (y/N) " answer
case "${answer}" in
  [yY]|[yY][eE][sS])
    echo "Installing ${PKG}@${latest} …"
    npm install "git+${REPO_URL}#v${latest}"
    ;;
  *)
    echo "Skipped. Staying on ${current}."
    ;;
esac
