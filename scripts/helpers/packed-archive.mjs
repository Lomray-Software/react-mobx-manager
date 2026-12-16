/**
 * Read the single packed package from `npm pack --json` output.
 *
 * npm 11 prints an array of packed packages; npm 12 prints an object keyed by package name.
 * The script runs with whichever npm invokes it, so accept both shapes.
 *
 * @param {string} output - stdout of `npm pack --json`
 * @returns {{ filename: string, files: { path: string }[] }} the packed package
 */
const packedArchive = (output) => {
  const result = JSON.parse(output);
  const entries = Array.isArray(result) ? result : Object.values(result ?? {});

  if (
    entries.length !== 1 ||
    typeof entries[0]?.filename !== 'string' ||
    entries[0].filename === '' ||
    !Array.isArray(entries[0].files) ||
    !entries[0].files.every((file) => typeof file?.path === 'string')
  ) {
    throw new Error(`Expected one packed archive from npm pack --json, got: ${output}`);
  }

  return entries[0];
};

export default packedArchive;
