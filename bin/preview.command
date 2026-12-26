#!/bin/bash
# See the site on this Mac the way it will look online. Nothing is published.
#
#   Finder:    double-click this file
#   Terminal:  bin/preview.command
#
# Your browser opens at http://127.0.0.1:4000. After you save a change, wait about
# 20 seconds and reload the page. Changes to _config.yml need a restart.
# To stop, press Control-C or close the window.

site="$(cd "$(dirname "$0")/.." && pwd)"
tools="$HOME/.website-preview" # Ruby and the site's plugins, kept apart from the rest of the Mac
address="http://127.0.0.1:4000"

if [ ! -x "$tools/ruby/bin/ruby" ]; then
  echo "The preview tools are not on this Mac ($tools is missing)."
  echo "INSTALL.md describes the theme's standard setup."
  exit 1
fi

if curl --silent --head --max-time 2 "$address" > /dev/null; then
  echo "The preview is already running at $address"
  open "$address"
  exit 0
fi

unset GEM_HOME GEM_PATH RUBYOPT RUBYLIB
export PATH="$tools/ruby/bin:$PATH" LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
export BUNDLE_GEMFILE="$site/Gemfile" BUNDLE_FROZEN=true
export BUNDLE_APP_CONFIG="$tools/bundle-config" BUNDLE_USER_HOME="$tools/bundle-home"
export JEKYLL_ENV=production # the same setting the published site uses
cd "$site" || exit 1

# Two publishing steps need extra software and do not change how the pages look, so they are
# skipped here: making smaller copies of photos, and converting a demo notebook no page uses.
ruby -ryaml -e '
  config = YAML.unsafe_load_file("_config.yml")
  puts({ "exclude" => config["exclude"] + ["assets/jupyter/"],
         "imagemagick" => config["imagemagick"].merge("enabled" => false) }.to_yaml)
' > "$tools/preview.yml" || exit 1

echo "Building the site. Your browser will open in about 20 seconds."
exec bundle exec jekyll serve --config "_config.yml,$tools/preview.yml" --destination "$tools/site" \
  --disable-disk-cache --host 127.0.0.1 --port 4000 --open-url
