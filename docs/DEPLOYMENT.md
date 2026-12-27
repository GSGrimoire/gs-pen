# Published version 13, 7 November 2026

The existing [GS Pen Test Lab](https://gs-pen-test-lab.goofyspook.chatgpt.site) published version 13 at 13:32:33 Europe/Copenhagen (UTC+01:00). Owner-only access was verified after deployment. Version 12 is still available for rollback.

| Item | Verified value |
| --- | --- |
| GitHub main commit | `90830575245bd042981d217646b631d237a6bea9` |
| Independently reviewed pull request head | `671973ed3d7122d0a35875c1edc3a38dd8ef8a7b` |
| Identical GitHub and Sites source tree | `65fa9529a1f49442a666065cf560716da7476058` |
| Sites source commit | `cb6df23c6c1d54d3bab313d272d1d5a8b69cbc48` |
| Sites stored normalized tar SHA-256 | `127678817a8d8a93d363b44e5c5458b5ce822fe2e93eff5c1f21e5ea388ec942` |
| Sites stored normalized tar size | 1,648,640 bytes, 73 files |
| Saved version | `appgprj_6adce46e22dc81918dab627af382c76a~appgver_fe6061a73f9c81918b4f1e1ad9a36da9` |
| Deployment | `appgdep_6aef1a57ee348191b56b45c98f242ae1` |
| Deployment status | `succeeded`, assistant connector enabled, environment revision `2` |
| Build | `workspace_v04_sites_1` |

The native stored tar values come from the [version 13 verification receipt](https://github.com/GSGrimoire/gs-pen/issues/27#issuecomment-6765613131). An earlier archive digest had no verified artifact representation or byte count and is omitted here. No byte equality between different archive formats is implied.

- Exact deployed source passed 163 local unit tests, production build, lint, type checks and whitespace checks. The identical reviewed tree passed 82 synthetic desktop and mobile browser tests and the caption research workflow. [Independent review](https://github.com/GSGrimoire/gs-pen/pull/45#pullrequestreview-5812037132) · [Unit and hosted checks](https://github.com/GSGrimoire/gs-pen/actions/runs/42286883343) · [Browser checks](https://github.com/GSGrimoire/gs-pen/actions/runs/42286883629) · [Caption research](https://github.com/GSGrimoire/gs-pen/actions/runs/42286883435). The GitHub connector returned no workflow runs on the merge commit.
- Signed-in browser verified the version 0.4 Extract screen, reopened an existing TikTok extraction, confirmed that the default Transcript displayed without timestamps and Clip text showed a distinct view, and observed a plain-text download start. The existing assistant content-list operation succeeded.
- Anonymous home, content and history requests returned 403. Synthetic forged identity returned 403. Service-only content and service with forged identity returned 403 with `AUTH_DENIED`. The service-only assistant endpoint returned 401. The retention endpoint returned 200 with `retentionPaused: true` and `expiredDeleted: false`. Access policy still allows only the owner, and the existing database binding and schema were preserved.
- Issue #27 remains open for fresh TikTok and Facebook provider requests, subtitle file validation, manual-source write/reopen/delete, and a real second-account test. No production test records were created or deleted.

---

# Published version 12, 4 November 2026

The existing owner-private GS Pen Site was updated successfully at **17:39:17 Europe/Copenhagen (UTC+01:00)** on 4 November 2026. URL: https://gs-pen-test-lab.goofyspook.chatgpt.site

## Exact release receipt

| Item | Verified value |
| --- | --- |
| Final GitHub source commit | `20dec279b09b0b287fbf82b62cc9651715ebd3bb` |
| Last application merge | `db560e62da95d47798fdcd469a9064cade5ba52c` (#37) |
| Exact GitHub and Sites source tree | `05e19593aca8af9cfa83e79a230bb4876055e0c8` |
| Pushed Sites source commit | `de46b2004881e7afc79785e5dacb6cbcc5b2b646` |
| Submitted compressed archive SHA-256 | `e4f582525e64a520a3fe9a9e3d0f4120dfd467a7c87d07de2231d68ad66fe44f` |
| Submitted archive bytes | 428609 |
| Sites stored normalized tar SHA-256 | `85aa79bda01027840c798b720e7b5f5dffee99b078edcb1b73d9d18f4d2d49cf` |
| Sites stored tar bytes / files | 1648640 / 73 |
| Saved version | `appgprj_6adce46e22dc81918dab627af382c76a~appgver_7ffcd3eea96881919c53f69bf10e6cf1` |
| Deployment | `appgdep_6aeb5fac207081918146dfe55b1234f8` |
| Terminal deployment state | `succeeded`, assistant capability ready, environment revision 2 |
| Client/server build | `workspace_v03_sites_3` |
| Access | Existing custom policy, exactly one owner, no additional editors, groups or external visitors |
| Rollback | Saved version 11 retains its archive and can be selected with the private deployment operation |

The compressed upload and normalized stored tar are different representations; their distinct digests above are intentional. Every tracked file blob and mode matched final GitHub source, and the resulting complete Git tree matched exactly before packaging. The build and source helpers pushed the source and packaged its production output. No application code was changed during release preparation. Documentation-only #43 was reviewed at exact head `570cc52`, passed required checks and merged before selection.

## Included changes and review

Version 12 includes retained-work paging (#19), TikTok vm/vt resolution (#21), Facebook video/reel resolution and caption fallback (#24), ordinary Facebook post shares (#26), failure guidance (#29), recovery-to-Create (#33), native timed-caption SubRip export (#35), desktop/mobile layout (#39), creative-cost disclosure (#41), and explicit pasted-source briefs (#37). PEN-029 has Claude's independent privacy/security review at exact head `6706912f7bc5bc247197f4803fea2679788593cc`, with no blockers, and the recorded owner inclusion decision. Publication authorization was renewed directly by the owner on 4 November.

## Completed verification

- Final main: **156 unit tests and 78 desktop/mobile Chromium checks passed**, alongside production build, lint and type checks. Workflow runs: https://github.com/GSGrimoire/gs-pen/actions/runs/41868563442 and https://github.com/GSGrimoire/gs-pen/actions/runs/41868563033 . The decoded browser job log confirms 78 passed; these provider and storage fixtures are synthetic.
- Local exact-source verification: 156/156 tests, static preview syntax checks, production Worker build and whitespace check passed. Dependencies and hosting manifest are unchanged from the prior Site source.
- Native Sites publication and saved-version reads confirm version 12 and its exact pushed source. The Site remains owner-private after deployment. Existing DB binding and all four tables were present before publication; no migrations, resets, credential changes, access changes or cleanup schedules were introduced.
- A fresh installed assistant `list_content_jobs` call succeeded after deployment with the new contract: `jobs: [], total: 0, nextCursor: null, limit: 50`. This confirms signed-in owner access to the deployed content-list path and its database. The prior version returned only `jobs: []`.
- The browser shows the private Site sign-in gate. Its separate cloud-browser session is not signed in. No owner sign-in credentials were requested or authentication weakened.
- An authenticated service call to the legacy retention endpoint returned 200 with `retentionPaused: true` and `expiredDeleted: false`. No production records were created or removed during the release checks.
- Direct anonymous, service-only and synthetic forged-identity probes were rejected; exact endpoint results are recorded in the release issue after verification. These probes do not constitute a real second-account test.

## Verification limits and remaining release acceptance

Deployment succeeded, but issue #27 remains open for the remaining hosted acceptance. The signed-in browser interface, real TikTok/Facebook provider samples, actual subtitle downloads, manual-source write/reopen/delete, storage self-check, paging beyond 50 stored records, and a real second-account rejection were **not tested on version 12**. Their source tests passed, but synthetic tests are not evidence of real provider availability. No real links or extracted content were committed. Platform request-body logging remains unverified.

Only the installed content-list assistant operation was exercised. No model service, media download, GS Poster action or social publication was performed. Existing source guards and retention-pause code remain intact. The deployed version is suitable for owner acceptance testing; broader extraction reliability is not established by publication.

Earlier pending-release notes below are historical and superseded by this actual version-12 receipt.

---

# Pending PEN-024 ordinary Facebook post-share release, 1 November 2026

**GitHub source merged, owner-private Site NOT published.** PEN-024 issue #25 / pull request #26 merged into main as `2a5fb303a83f232d04a6e1ff5a8532876187abca` on 1 November 2026. It adds ordinary Facebook post-share URL support, bounded safe redirect resolution, user-facing failure explanations and partial public-preview output. Final reviewed pull-request head `9b5fae3df315043e41a8640620731997d1a7a516` passed 143/143 unit tests, 68/68 desktop/mobile browser checks, hosted production build, lint and type checks (GitHub workflow runs 41346101335 and 41346101377). Node research workflow 41346101419 also passed. Tests are synthetic and do not verify any real Facebook or TikTok provider access. The earlier 30 October TikTok vm/vt and Facebook video/reel changes likewise remain unpublished. The last documented live Site version is 11 from 25 October. Do not equate accepted links with provider permission to retrieve content. Site source sync, owner-private deployment and real signed-in sample/authorization testing remain necessary.

---

# Pending short-link reliability publication, 30 October 2026

**GitHub source updated but private Site NOT published.** TikTok PEN-020 / pull request #21 merged to main as `9a72051cddb225c00830dd97023f405e257827f4`. Facebook/TikTok reliability PEN-023 / pull request #24 merged next as `33f87171f275467763c428359abf7826d3b0bb0a`. The latter is the merged application-code commit for this pair. The final source includes bounded TikTok/Facebook short-link resolution, additional TikTok public state parsing and up to three validated native caption candidates. It does not provide independent speech transcription or Facebook native captions.

Creator self-review: `docs/REVIEW_PEN_020.md`, `docs/REVIEW_PEN_023.md`. Final pull-request head `17766cfa7e0da0cc25cc016f9dd245cf87576be0` passed 126 unit tests and 68 desktop/mobile browser tests; hosted production build/lint/type checks passed (GitHub runs 41045679478 and 41045679530, retargeted runs 41045843453 and 41045843553). Browser/provider fixtures are synthetic, not real hosted TikTok/Facebook proof. Main push checks and real hosted acceptance should be checked separately.

**Publication blocker:** this chat has GitHub source-control access but no ChatGPT Sites source, save, deploy or private-browser publication tool. No Sites saved version, deployment identifier, source tree verification or new live version is claimed. Published version 11 remains the last verified live deployment in this ledger. Before telling the owner to retry the published Site, the next authorized Site maintainer must synchronize the exact merged main application tree, build/package, privately save and deploy, then verify owner/private access, anonymous rejection, the actual supplied TikTok short link and representative Facebook share links. Record the exact source commit/tree, package digest, version/deployment identifiers and test outcomes below. Never weaken owner identity or upload secrets to GitHub to work around missing Sites capabilities.

---

# Pending paging release, 28 October 2026

PEN-018 / issue #18 adds paging/counts and compact history summaries using ordinary code. It has not been deployed. Pen's signed-in list_content_jobs call succeeded on 26 October, returning jobs: []; prior version-11 uncertainty about that owner read path is superseded. Record the final main/source tree, version, deployment and new hosted list contract after publication. Keep owner-private access and paused retention.

---

# Published version 11, 25 October 2026

Owner-private version **11** deployed successfully at **13:07:41 Europe/Copenhagen (UTC+01:00)**. URL: https://gs-pen-test-lab.goofyspook.chatgpt.site

## Source and publication receipt

| Item | Verified value |
| --- | --- |
| Main application commit | `4a7d271af142a1d48affc994a9da4b42a178410a` |
| Exact application tree | `5029510bdafbd025b6d23ced233f952b652dd5a5` |
| Sites source commit | `d36fe98c852ffbffe9768ef9f8ddb3f16950578d` |
| Archive SHA-256 | `e84b47b6656d6e6ff955f4cae5806dedb04879460937c6c102950d6d75097cce` |
| Project | `appgprj_6adce46e22dc81918dab627af382c76a` |
| Saved version | `appgprj_6adce46e22dc81918dab627af382c76a~appgver_eeb39a75a5bc8191950b96633d0bfb16` |
| Deployment | `appgdep_6addf0d9991081919e6026f4eb2ecff7` |
| Deployment status | `succeeded`, `has_mcp: true`, environment revision `2` |
| Access | Existing custom owner-only policy preserved; one allowed user |
| Client/server build | `workspace_v03_sites_2` |

#15 merged first as `53bb1980e4a0c22dd5cf7a8ac65e3b8f05276a76`, after Claude's independent review of `09e8850` found no blockers. #17 was retargeted to main, C1 was corrected at `46d4c82c873cd3cc0751db1e25f12b47f22a5a05`, and fresh checks passed before its merge. The correction was self-reviewed against Claude's requested minimum fix; no second independent review of that corrective head is claimed. There was no intermediate deployment. The Site source tree was verified to have the same Git tree identity as the final main tree before publication. This later documentation receipt does not change the published application.

## Automated verification

- Corrective head after retarget: **100 unit tests, 62 desktop/mobile browser tests**, production build, lint and type checks pass. Migration consistency and whitespace checks pass locally. Runs: https://github.com/GSGrimoire/gs-pen/actions/runs/40191425394 and https://github.com/GSGrimoire/gs-pen/actions/runs/40191425408.
- Final main: unit, hosted build/lint/types and browser jobs all passed before publication. Runs: https://github.com/GSGrimoire/gs-pen/actions/runs/40191598867 and https://github.com/GSGrimoire/gs-pen/actions/runs/40191598823.
- Browser fixtures are synthetic provider/response tests, separate from the hosted checks below.

## Fresh hosted verification

- Signed-in owner sees the Create workspace and connected private backend. A disposable idea created a job in hosted storage; preparing the identical idea reused it. A structured draft validated/saved, survived page reload and reopened from saved jobs.
- Poster export downloaded successfully from the hosted endpoint. It contained `draft_post`, `submissionStatus: not_sent`, `requiresOwnerApproval: true`, and exactly `message`, `images`, `label`, `release` argument fields. No provider write was performed.
- Cancelling deletion kept the draft. Confirmed deletion removed the disposable job, cleared its open content, and the empty job list persisted after reload. Only the explicitly created test job was deleted. Existing extractions and diagnostic rows were not bulk-deleted.
- The hosted storage self-check reported: diagnostics/history write, isolation, retention pause and explicit deletion passed. This check creates and removes its own isolated fixture rows.
- All seven private-access assertions passed: anonymous root/content/MCP requests are 401; service-only content is 403; service-only MCP and forged visitor headers are rejected with 401 by the platform before application handling; legacy cleanup returns 200 with `retentionPaused: true` and `expiredDeleted: false`.
- The initial service harness expected application-level 403 for two MCP cases; the platform returns an earlier authentication-layer 401. The harness was corrected to accept either rejection status and rerun successfully. No authentication guard was weakened.
- Automatic expiry/count pruning is now paused in the running application, not just in its disabled schedule. Manual owner deletion remains available.

## Assistant connection and remaining limits

Sites reports the published MCP capability and supplies the endpoint `https://gs-pen-test-lab.goofyspook.chatgpt.site/mcp`. Its generated plugin is `plugin_asdk_app_sites_d8d5077ca42c8191bc8e4570797f6233`; plugin management confirmed **Already installed**. Those tools were not exposed to this active chat even after discovery, so a real signed-in assistant tool call and identity forwarding are **not yet verified**. Try the installed Pen plugin in a fresh chat and run `list_content_jobs` first. Do not substitute a service token for a visitor or loosen the owner guard. A real second signed-in non-owner client and Claude's external authentication also remain unverified; anonymous/service/forged-header rejection was tested, while alternate-owner checks pass in the automated worker tests.

GS Poster remains disconnected while the owner builds it. No Poster source was modified, no draft was sent or published, and no paid model service was called. Video rendering/uploads and generated media remain future work. The browser fallback can prepare a compact brief and save/export the assistant's structured response today; publication alone does not prove a full automatic cross-tool flow.

---

# Release preparation after Claude review, 25 October 2026

#15 passed independent review and merged as 53bb1980e4a0c22dd5cf7a8ac65e3b8f05276a76. #17 now targets main, with the required C1 owner-deletion correction and truthful source-copy wording. Final checks and private publication are pending; no intermediate deployment was made. The historical pending sections below describe preparation, not the latest merge state. Record the final main/source tree, saved version, deployment and hosted authentication/tool results here after publication. Poster is still disconnected and remains outside this release's live verification.

---

# Pending idea-to-draft workflow, 25 October 2026

Issue #16, branch `chatgpt/pen-idea-to-draft`, stacked on retention pause #15. First implementation and its plan are in docs/IDEA_TO_DRAFT_PLAN.md. This branch is not yet merged or deployed. No Site version was created, no model service was invoked, and no Poster submission occurred. Local unit/build/lint/type and migration checks plus GitHub desktop/mobile fixtures are the verification scope; hosted migration, tool discovery, authentication and provider writes remain unverified for this branch.

---

# Pending retention change, 25 October 2026

The user requested pausing automatic record deletion. Daily cleanup task `6adcf46e17b481919332f80387ddacfb` was disabled successfully. Issue #14 and branch `chatgpt/pen-retention-pause` prepare the application changes; these are not yet merged or deployed. Version 10 remains live, so normal-use expiry/count pruning still applies until the reviewed follow-up release. No user records were deleted or migrated during preparation.

Local verification: 91 unit tests, Sites production build, lint and types pass. Browser verification is delegated to the existing GitHub desktop/mobile workflow because this container lacks its Chromium executable. No hosted verification of the changed policy is claimed before deployment. The scheduled-task pause is the only live state change so far.

---

# Reviewed main release, 25 October 2026

Owner-private version **10** deployed successfully at 06:00:32 UTC, 07:00:32 Europe/Copenhagen (UTC+01:00).
URL: https://gs-pen-test-lab.goofyspook.chatgpt.site
Project: `appgprj_6adce46e22dc81918dab627af382c76a`
Saved version: `appgprj_6adce46e22dc81918dab627af382c76a~appgver_8b7154e677148191853a2fe217c2b297`
Deployment: `appgdep_6add9af1de1881918aaf0aa6d2e560fc`
Environment revision: **2**, with both owner email and Site-specific owner identifier configured as secrets. Values are deliberately excluded from this ledger.

## Exact source reconciliation

- GitHub merged main: `8a406c758a3f75a54782425e3eabd226de25c8a5`.
- GitHub main tree: `7f605751b6f64543da3a58388c94b7ab65f80892`.
- Sites runtime source: `a0ce2411dae44cb1076b284c5f6f8d4e19dd81df`.
- The Sites source tree was checked against GitHub main and is exactly `7f605751b6f64543da3a58388c94b7ab65f80892`, including file modes. This release was built and packaged only after all four requested merges.
- Saved artifact: SHA-256 `52327f9d9d7b59c85e2d61f018252cb60acf38e50e264f6103807144f9b06135`, 1,566,720 bytes, 67 files.
- This receipt is committed to GitHub after publication. Its subsequent documentation-only commit does not change the deployed application tree; another publication is unnecessary for that receipt.

## Review corrections and ordered merges

Claude independently reviewed the original stack in [the combined report](https://github.com/GSGrimoire/gs-pen/pull/7#issuecomment-6393655281), with inline comments on each pull request. Corrective changes were self-reviewed against those findings and tested; no second independent review of the corrective heads is claimed. The user explicitly authorized corrections and sequential merges.

| Pull request | Corrective head | Merge into main | Unit tests | Desktop/mobile browser checks |
|---|---|---|---|---|
| #7 | `bff165f0bf6a7041f3771b2a999d74fe7471373b` | `5f8d226a0d4913c328e781831f7169d376c1a08a` | 70 | 26 |
| #9 | `0f9ebd5165011bddec78dc861b10f48f7fb4a1f1` | `ffce50d71248eebe347222d7d9858cd2e0afe15e` | 80 | 30 |
| #11 | `011c64a60f8f23c46744307bed56fb67e8cee66f` | `0596d90941f9ba2ddd103b65462e68fe164689fe` | 85 | 40 |
| #13 | `20edeeed8a02416a94ccf7feea2b51b81553030e` | `8a406c758a3f75a54782425e3eabd226de25c8a5` | 89 | 48 |

Every pull request targeted main before merging. Checks were rerun after each retarget, and merges used expected-head guards and merge commits, preserving the stacked ancestry. The final main push also passed all 89 unit and 48 browser checks, Sites production build, lint and TypeScript checking.

- #7 checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40166936720 and https://github.com/GSGrimoire/gs-pen/actions/runs/40166936762.
- #9 checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40167086422 and https://github.com/GSGrimoire/gs-pen/actions/runs/40167086463. Fresh live research probe https://github.com/GSGrimoire/gs-pen/actions/runs/40167086434 returned 15 and 12 caption cues with strict video matching.
- #11 checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40167227725 and https://github.com/GSGrimoire/gs-pen/actions/runs/40167227722.
- #13 checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40167358019 and https://github.com/GSGrimoire/gs-pen/actions/runs/40167358109.
- Final main: https://github.com/GSGrimoire/gs-pen/actions/runs/40167450579 and https://github.com/GSGrimoire/gs-pen/actions/runs/40167450724.

Required corrections cover hosted workflow triggers/build/type checking, frozen dependency installation without tracked policy rewrites, executable installer scripts, raw-import declarations, accurate oversized-response codes, single-pass caption entity decoding, exact requested-video caption scoping, stale history response/provenance races, mobile creator wrapping, opener isolation and exact desktop-link boundaries. Documentation and client/server build labels are reconciled. All branch diffs passed whitespace checking.

## Fresh hosted verification on version 10

- The existing signed-in owner loaded the workspace, diagnostics and history after the stricter identifier requirement. Sharing remained owner-only, without external viewers, editors or groups.
- The actual database self-check reported: “Passed: diagnostics and history write, isolation, expiry and deletion.” It uses isolated disposable rows, leaving real records untouched.
- Seven direct dispatch/service tests passed: anonymous root/history/diagnostics returned 401; forged owner headers without service access returned 401; service-only history reads and forged owner headers through service access returned 403; service retention returned 200 with `expiredDeleted:true`.
- Both known TikTok examples were freshly retrieved through the hosted Site, returning 15 and 12 timed native caption cues. Metadata was available for both; post text was available for the first and correctly unavailable for the second. These are two sample results, not universal provider reliability.
- Both results saved automatically. Reload showed four saved extractions including the two existing user results; the 12-cue result reopened from Recent, with the assistant handoff controls enabled.
- A bounded database sample included three events from build `workspace_v02_sites_3`. Those events contained none of the tested content fields, source links, sample video identifiers or creator handles. The hosted privacy self-check also passed. No raw diagnostic records or extracted content were committed.
- Existing hourly cleanup automation `6adcf46e17b481919332f80387ddacfb` was confirmed enabled; its last observed run was 25 October 2026 at 05:19 UTC. No duplicate task was created. The freshly tested retention endpoint physically deletes already expired rows using server time.

## Verification limits and nonblocking follow-ups

Local Chromium was unavailable in this container, so local browser attempts could not launch. The passing desktop/mobile evidence above comes from GitHub runners installing the exact pinned browser. Those browser provider fixtures are synthetic; fresh hosted provider and database checks are listed separately.

A second real signed-in account, native Claude app delivery and real destination prompt submission remain unverified. Nothing is submitted automatically. Real logging/database failure injection was not performed on the hosted user database; nonblocking failure behavior is covered by unit and browser fixtures. Facebook retrieval was not freshly re-probed in this release because its adapter was unchanged.

Diagnostics rely on exactly one permitted owner and have no owner column. Add ownership before widening access. The narrow service retention endpoint relies on the private dispatch boundary; a separate task secret is a possible future hardening. Compact history summaries can reduce listing overhead. These are recorded in BACKLOG.md.

Application history and diagnostics expire after 30 days. Physical cleanup can lag until the next successful hourly task. Sites infrastructure request metadata remains under separate platform retention, outside the application's 30-day promise.

---

# Historical publication receipts

The records below describe earlier versions and are superseded by version 10 above.


# PEN-011 release verification, 24 October 2026

Owner-private publication succeeded at 19:36 UTC (21:36 Copenhagen). URL: https://gs-pen-test-lab.goofyspook.chatgpt.site. Project `appgprj_6adce46e22dc81918dab627af382c76a`; runtime source `7675ca656d74160e8d9b668c37f08a3fd2c03ef6`; saved version `appgprj_6adce46e22dc81918dab627af382c76a~appgver_9cf19f0af6c8819194c77cbafb31fef2`; deployment `appgdep_6add0899e1d88191b7db64205c24f7a1`. Owner-only access, no external viewers/editors, confirmed before publication. No access/storage/backend changes.

GitHub implementation `90e7deedbf8ff358da9f5fecb8b9f68b6a54eb68`, focus-order fix `192cf237d05f038d22376c1bd9d0f7722cceb75c`; issue #12, pull request #13 stacked on #11 and unmerged. The publication source contains both changes. This documentation receipt is recorded after deployment and does not change runtime behavior.

Verification:
- 82 unit tests passed locally and in GitHub. Final code browser suite passed 42/42 desktop/mobile Chromium checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40125872572; unit workflow: https://github.com/GSGrimoire/gs-pen/actions/runs/40125872689.
- New synthetic browser cases cover complete saved-result package from the unavailable Whisper tab, trusted fixed assistant destinations, diagnostic exclusion, clipboard rejection, popup blocking, full long partial results, desktop-link visibility and mobile layout. Unit checks verify full prompt contents, end timestamps, hashtags, metadata, preview provenance and conservative Unicode/length bounds.
- Hosted signed-in browser reopened existing Facebook and TikTok extractions. Both assistant buttons reported resolved clipboard writes and opened their actual destinations: Claude sign-in at https://claude.ai/login?from=logout&reauth=1&returnTo=%2Fnew%3F and ChatGPT at https://chatgpt.com/. A TikTok handoff also worked while viewing the unavailable Whisper tab, independently of current-tab copy being disabled.
- The browser automation virtual clipboard could not read back the browser page's clipboard. Exact payload verification therefore comes from unit and synthetic browser checks, not a claimed live paste/readback. Neither destination received an automatically submitted prompt.
- Claude desktop prefilling is a documented opt-in deep link under conservative limits, not verified in this Linux cloud browser. Physical phone/desktop app delivery is not claimed. Website launches use plain fixed links and require pasting. Long prompts are never silently truncated.
- Self-review only; independent review remains required before merge. No new provider retrieval is claimed. Diagnostic storage and history behavior retain the existing tested backend.

---

# PEN-010 release verification (24 October 2026)

Orange workspace and separate owner-private saved extraction history are deployed and verified. Site identity and owner-only audience are preserved. Migration `0001_mighty_captain_britain.sql` was generated through Drizzle, inspected, applied to the local preview database and applied by Sites during deployment.

Hosted-tested source: `36694bf049339b93f9d8a4fa0c4c70f38016c1fe`. Private deployment: `appgdep_6add0498c4c481919bf60c5172b187e2`. Saved version: `appgprj_6adce46e22dc81918dab627af382c76a~appgver_53c878f914c48191860cb25fda9a5156`. URL: https://gs-pen-test-lab.goofyspook.chatgpt.site. GitHub implementation: `75751063a983f1b63538014abbcbe9aca703ec10` plus state fixes `053810cdc42bb5de04646c8a8f4c01c8e7600bf6`; pull request #11 stacked on #9, unmerged.

Verification:
- 80 unit checks passed locally and in GitHub. Final functional-head browser run passed 34/34 desktop/mobile Chromium checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40124648711. Includes navigation, filtering, reopening after reload, deletion/cancel confirmation, output safety, export structure, save failures and mobile layout. Those provider responses are synthetic.
- Separate real hosted TikTok request returned 62 caption cues, post text and metadata; saved automatically, survived reload and reopened without another provider request. Current-tab clipboard copy reported success.
- Real hosted Facebook request returned 1,528 post characters, five hashtags and metadata, saved as a partial result without native captions. Structured export downloaded and was inspected: platform captions empty, independent transcript not implemented, preview warning preserved, diagnostic events excluded.
- Actual database has two owner extraction rows with exactly 30-day expiry. Hosted disposable-record self-check passed diagnostics/history write, owner isolation, physical delete and expiry. No user extraction was deleted during hosted testing; individual deletion/cancel was verified through synthetic browser acceptance tests and real SQL unit checks.
- Service retention request returned 200 with expiredDeleted true. Service history read and forged-identity history read returned 403; anonymous history read returned 401. No second signed-in account was available; row isolation is covered by actual database self-check and unit tests, with missing/alternate identity rejection.
- Existing hourly cleanup automation `6adcf46e17b481919332f80387ddacfb` was retained and extended to saved history. Its schedule and enabled state were preserved; successful runs are silent. Cleanup deletes expired rows on access and through the hourly unattended endpoint, so physical removal while closed can lag expiry by up to the next successful hourly run.
- Desktop visual review completed. A final logo alignment correction and documentation publication follow this functional release; no retrieval, storage or authorization changes are included in that correction.

This is self-review only, with independent review still required before merge. Facebook captions, YouTube, independent Whisper and frame text recognition remain unimplemented. No new provider support is claimed.

---

# Current deployment ledger: 24 October 2026

Historical records below predate the actual Sites deployment and are superseded here.

Existing Site: https://gs-pen-test-lab.goofyspook.chatgpt.site
Project: `appgprj_6adce46e22dc81918dab627af382c76a`
Audience: custom access restricted to the owner, no external visitors or editors (confirmed via Sites).
Baseline: private Site version 4, source `4a99dc9aec629ff2813d9a17a9c48ad834a594e2`.

PEN-009 build: `testlab_v01_sites_2`. Adds TikTok post/metadata and initial Facebook public post retrieval. 75 unit tests pass. Live Node probes returned 62 TikTok caption cues plus post data and 1,528 Facebook post characters plus creator/title. These probes do not substitute for hosted verification. Private deployment succeeded at 18:25 UTC on 24 October 2026 (20:25 Copenhagen). Saved version ID: `appgprj_6adce46e22dc81918dab627af382c76a~appgver_2c9ab98f65b081919d8020bf1dce70d3`. Deployment ID: `appgdep_6adcf7edb9b0819199c82aeb65ff5861`. Runtime source commit: `e12c086d14522fd49c8d50469cd29bee767b32a4`. GitHub implementation commit: `2b138b442ed2f2a4d954799e44911c8c61edb447`, pull request https://github.com/GSGrimoire/gs-pen/pull/9 (stacked on #7; unmerged).

Hosted signed-in verification passed:
- Supplied TikTok: 62 native timed cues, post text with three hashtags, creator/username, publication time, 136-second duration, dimensions, language and engagement fields displayed in independent tabs.
- Supplied Facebook: 1,528 post characters and five hashtags from the public share title, creator The Dungeon’s Loot, post title and engagement summary. Public-preview completeness warning displayed. Native captions and Whisper correctly remain unavailable. Partial-result state selects post text automatically.
- Automatic database logging: new `post_parse`, `metadata_parse` and `PARTIAL_RESULT` events present, with boolean availability fields. Inspected 82 stored events; extracted source text, creator handles/names and requested video identifiers absent.
- Actual database write/privacy/deletion/expiration self-check passed. Anonymous diagnostic request returned 401. No alternate-account browser test in this increment; existing negative-identity unit tests pass and authorization was unchanged.
- Hosted desktop page has no horizontal overflow at 1,348 pixels. GitHub desktop/mobile Chromium suite passed 30/30 synthetic acceptance checks: https://github.com/GSGrimoire/gs-pen/actions/runs/40120557480. Unit workflow and segregated two-sample TikTok live research workflow also passed on the implementation commit: runs 40120557439 and 40120557556.
- Browser tests use synthetic responses; live hosted requests above were verified separately. Review remains self-review, not independent approval.

Automatic diagnostic storage uses the existing Sites database with owner authorization and 30-day deletion; new post/metadata outputs are excluded. Hosting infrastructure retains separate request metadata under platform policy. No change to authentication, sharing, credentials, or retention in this increment.

Review is self-review only. GitHub change remains unmerged pending independent review. Facebook native captions, frame text recognition and Whisper are not implemented.

---

# GS Pen deployment ledger

## Current state, 25 October 2026

The existing owner-private Site is deployed at https://gs-pen-test-lab.goofyspook.chatgpt.site, project `appgprj_6adce46e22dc81918dab627af382c76a`. Its latest pre-review runtime source is `7675ca656d74160e8d9b668c37f08a3fd2c03ef6`, saved version `appgprj_6adce46e22dc81918dab627af382c76a~appgver_9cf19f0af6c8819194c77cbafb31fef2`, deployment `appgdep_6add0899e1d88191b7db64205c24f7a1`. This receipt is from the existing release, not the corrective changes in pull request #7.

The live Site already contains later stacked changes. Corrective merges must proceed #7, #9, #11, #13, each retargeted to main and rechecked, before publishing a reconciled main tree. Preserve owner-only access. Record the new GitHub main commit, Sites source commit, saved version, deployment and verification results after publication.

Claude's independent review is recorded in pull request #7, combined comment 6393655281, with inline findings on all four pull requests. Fixes are self-reviewed against those findings. Browser acceptance uses synthetic provider fixtures against the loopback research server; hosted authorization, database and provider checks require separate evidence.

## Historical pre-deployment evidence



## PEN-010 final publication receipt
Final owner-private publication succeeded at 19:23 UTC (21:23 Copenhagen) on 24 October 2026. Source `26c26aab24534f1ae0f6a5f3d1774947641c03ed`; saved version `appgprj_6adce46e22dc81918dab627af382c76a~appgver_fa5d1a1e246c8191969e78ecc83ff255`; deployment `appgdep_6add059c7afc81919fd8dab681d0c86c`. URL unchanged: https://gs-pen-test-lab.goofyspook.chatgpt.site. Final source adds only wordmark alignment and verification documentation to the hosted-tested functional version. The final GitHub implementation head `153e06507573a3d7f32f9aeb249e9b5358b136dd` also passed the 80-unit and 34-browser checks, browser run https://github.com/GSGrimoire/gs-pen/actions/runs/40124975851. Final desktop visual review confirmed aligned wordmark, owner backend connected, separate hidden Diagnostics view and no horizontal overflow at 1,348 pixels. This receipt is committed to GitHub after publication; no application code changes are included in it.
## Final documentation publication receipt
At 18:29 UTC (20:29 Copenhagen), owner-private publication succeeded for source `8b99ff7755bc0c90af91aa3cdf1d24959c96b4b4`, saved version `appgprj_6adce46e22dc81918dab627af382c76a~appgver_0fa137b2890c8191b137b182ca3f2c59`, deployment `appgdep_6adcf8e207788191bb8023831026c581`. URL unchanged: https://gs-pen-test-lab.goofyspook.chatgpt.site. This final source differs from the hosted-tested runtime commit only in BACKLOG.md, docs/DEPLOYMENT.md and docs/HANDOFF.md. Application code/build output is unchanged; no repeat provider calls were required. This receipt is recorded on the GitHub feature branch after publication.
On 24 October 2026, local preview acceptance passed 22 desktop/mobile checks in run 40113533641. That run preceded Site provisioning and did not establish hosted authentication or database behavior. Later historical publication receipts are preserved in the descendant pull requests and Site source history.

The research Node server remains loopback-only and must never be exposed publicly. The live service instead uses the authenticated Sites worker and owner-private database. Diagnostics have 30-day application retention with hourly physical expiry; infrastructure request logs have independent platform retention.
