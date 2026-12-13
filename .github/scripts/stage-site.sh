#!/bin/sh
# stage-site.sh — copy the Pages site into _site/ by ALLOWLIST.
#
#   sh .github/scripts/stage-site.sh [dest]      (default: _site)
#
# Only what the deployed pages need goes in: the root redirect, the viewer
# prototypes, the grove modules they import, and the two generator outputs
# (tree.json, time-axis.json). The raw log (data/growth-log.jsonl),
# tree.config.yml, harvester/ and milestones never enter the artifact
# (ADR-0010, docs/03 §6). Left out on purpose:
#   - prototypes/time-axis-board/: its sketches read the raw log and carry the
#     old in-page weight tables, so they stay local design-board pages;
#   - data/mock/: the frozen fixture's milestone note names a private repo.
#     acacia-sketch ?data=mock is local-only; grove-walk falls back to an
#     impostor for the mock member.
# check-site-privacy.mjs verifies the result before upload.
set -eu
dest="${1:-_site}"
rm -rf "$dest"
mkdir -p "$dest/prototypes" "$dest/grove" "$dest/data"
cp index.html "$dest/"
for p in time-axis acacia-sketch acacia-look grove-sketch grove-walk mood-sketch; do
  cp -R "prototypes/$p" "$dest/prototypes/"
done
cp grove/place.mjs grove/walk-app.mjs "$dest/grove/"
cp data/tree.json data/time-axis.json "$dest/data/"
echo "staged $dest"
