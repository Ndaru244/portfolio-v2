#!/bin/sh
set -e

if [ -d src/app/admin ]; then
  test ! -e src/.admin-temp
  mv src/app/admin src/.admin-temp
  trap 'mv src/.admin-temp src/app/admin' EXIT
fi

next build --webpack
