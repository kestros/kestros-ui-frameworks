/*
 *     Copyright (C) 2020  Kestros, Inc.
 *
 *    This program is free software: you can redistribute it and/or modify
 *    it under the terms of the GNU General Public License as published by
 *    the Free Software Foundation, either version 3 of the License, or
 *    (at your option) any later version.
 *
 *    This program is distributed in the hope that it will be useful,
 *    but WITHOUT ANY WARRANTY; without even the implied warranty of
 *    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *    GNU General Public License for more details.
 *
 *    You should have received a copy of the GNU General Public License
 *    along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 */
/*
 * Builds versions/1.0.0/css/tailwind.css from the classes this module's views use.
 * Regenerate from this directory after changing a view or a variation:
 *
 *   npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css \
 *     -o src/content/jcr_root/etc/vendor-libraries/tailwind-css/versions/1.0.0/css/tailwind.css --minify
 *
 * Variation classes are node names in .content.xml (e.g. <gap-4 .../>), so the XML is scanned too.
 */
module.exports = {
  content: {
    relative: true,
    files: [
      './src/content/jcr_root/apps/**/*.html',
      // Named explicitly: a glob does not match dotfiles.
      './src/content/jcr_root/apps/**/.content.xml',
    ],
    // The default extractor skips a class that follows '<' directly, which is every variation node name.
    extract: {
      xml: (content) => content.split(/[<>"'\s=/]+/).filter(Boolean),
    },
  },
  corePlugins: {
    // preflight.css ships alongside tailwind.css in the same library.
    preflight: false,
  },
  theme: {
    extend: {},
  },
  plugins: [],
};
