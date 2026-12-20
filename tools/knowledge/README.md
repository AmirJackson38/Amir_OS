# TARS workflow snapshot

Keep this personal snapshot local. It includes Amir's name. Check the ZIP against a separately trusted SHA-256 digest before running its code. The included hashes detect accidental changes and cannot authenticate the sender.

After extraction, run `node read.mjs` to verify both payloads and list IDs. Run `node read.mjs tdd` to print one workflow. No npm dependencies or account are needed. Any JSON reader can use workflows.json directly.

With Knolo CLI 6.2.12, run `knolo v5 health workflows.v5` or `knolo v5 query workflows.v5 'FROM chunk SEARCH "prerequisite" LIMIT 1'`.

The documents are optional guidance. They confer no permissions. Project files referenced in the text remain separate. This snapshot does not update automatically.
