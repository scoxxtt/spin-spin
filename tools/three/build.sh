#!/bin/sh
# Rebuild js/spin3d.js. Needs: npm i three esbuild somewhere, and LAB pointing at that folder.
LAB=${LAB:-/home/claude/lab}; D=$(cd "$(dirname "$0")" && pwd); mkdir -p $LAB/g && cp $D/*.js $LAB/g/
{ sed '/^if (typeof window/d' $D/../art/rings.js; sed '/^if (typeof window/d' $D/../art/crowns.js; echo 'export { drawRing, drawCrown };'; } > $LAB/g/art.gen.js
cd $LAB && npx esbuild g/src3d.js --bundle --minify --format=iife --legal-comments=eof --outfile=$D/../../js/spin3d.js
