import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

execFileSync("npm", ["run", "build"], { stdio: "inherit" });
if (process.argv.includes("--dry-run")) {
    console.log("Build ready to inspect in dist/. Nothing pushed.");
    process.exit(0);
}

function git(...args) {
    return execFileSync("git", args, { encoding: "utf8" }).trim();
}

// Stage the contents of dist/ at the branch root without touching the user's index.
const temp = mkdtempSync(join(tmpdir(), "gh-pages-"));
try {
    process.env.GIT_INDEX_FILE = join(temp, "index");
    git("--work-tree=dist", "add", "--force", "--all");
    const tree = git("write-tree");

    // Append to the remote branch without checking it out or force-pushing.
    git("fetch", "origin", "gh-pages");
    const parent = git("rev-parse", "FETCH_HEAD");
    if (tree === git("rev-parse", `${parent}^{tree}`)) {
        console.log("GitHub Pages is already up to date.");
    } else {
        const commit = git("commit-tree", tree, "-p", parent, "-m", "Deploy static site");
        git("push", "origin", `${commit}:refs/heads/gh-pages`);
        console.log("Published dist/ to gh-pages.");
    }
} finally {
    rmSync(temp, { recursive: true, force: true });
}
