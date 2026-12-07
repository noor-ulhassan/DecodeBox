# Changelog

All notable changes to OWASP DecodeBox are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [0.4.0](https://github.com/noor-ulhassan/DecodeBox/compare/v0.3.5...v0.4.0) (2026-12-07)

### Added

- add client-side import/export for saved recipes ([`64a6947`](https://github.com/noor-ulhassan/DecodeBox/commit/64a6947c6deb7513b5d011b6ffc87e02e4d3c2c4))
- add documentation access and mobile header navigation ([`5adaa7e`](https://github.com/noor-ulhassan/DecodeBox/commit/5adaa7e8e32fc921685d7d630da4b843ef898e7f))
- improve documentation access, mobile UX, and security ([`c0038d6`](https://github.com/noor-ulhassan/DecodeBox/commit/c0038d66e0b07f4f8ca352f68637325399845f90))
- introduce standalone JavaScript SDK ([`2e9aa51`](https://github.com/noor-ulhassan/DecodeBox/commit/2e9aa51f74d2f2f7c5d7f34f0326fd0235ff52de))
- **sdk:** integrate Java and browser providers with the shared engine ([`5b41c1d`](https://github.com/noor-ulhassan/DecodeBox/commit/5b41c1d56bc122daa6a26ae0c2b3a04caa8b0b93))

### Changed

- **core:** cache prepared alphabet decoders ([`668359e`](https://github.com/noor-ulhassan/DecodeBox/commit/668359e36506f01d2abccdb409052aa053769ef9))
- optimize embedded candidate overlap checks ([`3a0c058`](https://github.com/noor-ulhassan/DecodeBox/commit/3a0c0585c93a48c74273654454810393f101f6ad))
- **repo:** group application entry points and engine regression tests ([`3256e9f`](https://github.com/noor-ulhassan/DecodeBox/commit/3256e9fd0dd69a1ca29e191990cb8502fe64ca01))

### Fixed

- add mobile entry and exit for the Search/CTF view ([`b8e555d`](https://github.com/noor-ulhassan/DecodeBox/commit/b8e555db5d833eb5df78bbfc56aa8e029213cba9))
- add mobile Search/CTF navigation ([`3223d1d`](https://github.com/noor-ulhassan/DecodeBox/commit/3223d1d932f7e001822139b67381f47e92e90b35))
- auto-expand newly created favorites and recent sections ([`26cc88d`](https://github.com/noor-ulhassan/DecodeBox/commit/26cc88d64dca1d864dd371c7606ad045c344e950))
- auto-expand newly created favorites and recent sections ([`7805925`](https://github.com/noor-ulhassan/DecodeBox/commit/7805925b543158fe65e4d5486a8b12849bddf431))
- clear stale recipe message after a successful delete ([`431c440`](https://github.com/noor-ulhassan/DecodeBox/commit/431c440bb0cc69dec3c2ab19f5f7d48a8e575780))
- **detection:** ensure fair embedded candidate processing ([`ca27bc6`](https://github.com/noor-ulhassan/DecodeBox/commit/ca27bc6a14c06e2d33e756dbcaef7efe997a1cd0))
- **detection:** separate embedded candidate budgets ([`de77028`](https://github.com/noor-ulhassan/DecodeBox/commit/de77028893ea09c41b7317cfd51bea1a75b2422e))
- **docs:** exclude a pending milestone SDK archive from the link check ([`6bdc5b0`](https://github.com/noor-ulhassan/DecodeBox/commit/6bdc5b061af4c3447ce55fed51cbe463f9016aef))
- **docs:** preserve portal routes and verify published operation pages ([`9d220ce`](https://github.com/noor-ulhassan/DecodeBox/commit/9d220cea24e6ad1e9ed79a8c97b72120f9a42f22))
- **encodings:** decode uuencode lines whose trailing spaces were stripped ([`1c961e8`](https://github.com/noor-ulhassan/DecodeBox/commit/1c961e87f032bc4d6d2e4b52e4b8a3e4d89f46d3))
- **encodings:** decode uuencode lines whose trailing spaces were stripped ([`b1bd27a`](https://github.com/noor-ulhassan/DecodeBox/commit/b1bd27a73f3c00401c32b96409217117e6290853))
- **encodings:** enforce the output limit while uudecoding ([`efb10fb`](https://github.com/noor-ulhassan/DecodeBox/commit/efb10fb51a17dd7efb1ca0c75910d7c08e212e5c))
- **encodings:** refuse Base45 and Base85 groups that overflow ([`9a22db1`](https://github.com/noor-ulhassan/DecodeBox/commit/9a22db181bd9b9605224b1fb3cf6dc9c39161a20))
- **encodings:** refuse Base45 and Base85 groups that overflow ([`8942e27`](https://github.com/noor-ulhassan/DecodeBox/commit/8942e27f14ef576d348c1c8f1be282226ca1b090))
- **encodings:** refuse punctuation in Punycode digits ([`6da262b`](https://github.com/noor-ulhassan/DecodeBox/commit/6da262b77f8c81a105559eab3e811164b753fd65))
- **encodings:** refuse punctuation in Punycode digits ([`c9208f7`](https://github.com/noor-ulhassan/DecodeBox/commit/c9208f78ab94948102136aa1ac6d0ec8391e956d))
- enforce operation-aware import validation and normalization persistence ([`6be1e0f`](https://github.com/noor-ulhassan/DecodeBox/commit/6be1e0fa65f00c68fae01735b8adab5e385a50a4))
- **engine:** report the correct step after Fork ignores an error ([`d6669fe`](https://github.com/noor-ulhassan/DecodeBox/commit/d6669fe7e4f8a44972d50912a07f95415dc26096))
- **engine:** report the correct step after Fork ignores an error ([`86428bc`](https://github.com/noor-ulhassan/DecodeBox/commit/86428bce9022a3bd94cb9a309a15cfc67ff50f90))
- fail closed on empty catalogue and keep normalized recipes in sync ([`ea2f60e`](https://github.com/noor-ulhassan/DecodeBox/commit/ea2f60ebdbdc5b0211aa885e61e86c40b1b92791))
- guard saved recipe loading during startup ([`9b9c7af`](https://github.com/noor-ulhassan/DecodeBox/commit/9b9c7af36c875148cda82ea455f15c8f286b7d69))
- improve sidebar quick-access defaults ([`f86d350`](https://github.com/noor-ulhassan/DecodeBox/commit/f86d350b9a56f8e982140c2fc1a51eb606e34b39))
- improve sidebar quick-access defaults ([`25e50ae`](https://github.com/noor-ulhassan/DecodeBox/commit/25e50aee69509511979e2c53b622a6bb89bd0d29))
- keep malformed recipes dropped while validating imported args ([`3f9a48c`](https://github.com/noor-ulhassan/DecodeBox/commit/3f9a48c3f1deedf8570334e26f86ae88f70c83b2))
- make HelpDialog modifier labels platform-aware and drop stopPropagation ([`28cbd2e`](https://github.com/noor-ulhassan/DecodeBox/commit/28cbd2eb00f06ed6924619a9526953292f5b262c))
- make keyboard shortcuts work and read correctly on macOS ([`89f72e8`](https://github.com/noor-ulhassan/DecodeBox/commit/89f72e8cc93422282b1ad9bc75e28a39ada52152))
- match non-ASCII text in search, filter and identifier operations ([`7855e63`](https://github.com/noor-ulhassan/DecodeBox/commit/7855e631a55eb771586be4327068fc62a8f5407e))
- match non-ASCII text in search, filter and identifier operations ([`9c24c05`](https://github.com/noor-ulhassan/DecodeBox/commit/9c24c05ca087a53465453300e150693bc4a4c750))
- **mobile:** keep navigation visible in Search and CTF ([`d18362b`](https://github.com/noor-ulhassan/DecodeBox/commit/d18362bc688ea75166ceb1a7f610ae2d3e3e0a80))
- **mobile:** keep navigation visible in Search/CTF ([`b22f3f3`](https://github.com/noor-ulhassan/DecodeBox/commit/b22f3f335b873a6ae4bd479118652424e7a17537))
- **network:** read IPv6 addresses that end in an IPv4 address ([`d9183fc`](https://github.com/noor-ulhassan/DecodeBox/commit/d9183fc796534cd63ae1e0a3f89147a4eee9d27b))
- **network:** read IPv6 addresses that end in an IPv4 address ([`ed6de8f`](https://github.com/noor-ulhassan/DecodeBox/commit/ed6de8faa6d969c443218aba00e7ae11f00f8598))
- **network:** refuse stray colons in IPv6 addresses ([`42465f8`](https://github.com/noor-ulhassan/DecodeBox/commit/42465f8f2f381f3307bce8b731e8b120702f10d2))
- **network:** require :: to stand for at least one IPv6 group ([`4d9e9f9`](https://github.com/noor-ulhassan/DecodeBox/commit/4d9e9f91253acd740a68bdb77278571ac402131b))
- **network:** validate embedded IPv4 the same way in both IPv6 parsers ([`f8b736e`](https://github.com/noor-ulhassan/DecodeBox/commit/f8b736e251fc47018b22e38be143a4a9831009dd))
- **pages:** decouple latest publication from SDK archives ([`69998b4`](https://github.com/noor-ulhassan/DecodeBox/commit/69998b4c2b5184bb0e2d96ac7b830921b089940d))
- preserve toggleString values and validate toggle format separately ([`de495b0`](https://github.com/noor-ulhassan/DecodeBox/commit/de495b020c90fd7c9e1e2f91c54720dba50bcfa3))
- prevent embedded candidate starvation ([`7826e76`](https://github.com/noor-ulhassan/DecodeBox/commit/7826e76e182e0cc975b16689f310bfbde59cfede))
- prevent embedded detection candidate starvation ([`a6828ef`](https://github.com/noor-ulhassan/DecodeBox/commit/a6828ef713d48ca0f1bc8305694ca265b54d7568))
- read back every IP form change-ip-format writes ([`a0ab2c2`](https://github.com/noor-ulhassan/DecodeBox/commit/a0ab2c2a35294100a0bf9dfa0d74a89e9456065a))
- read back every IP form change-ip-format writes ([`76bbed5`](https://github.com/noor-ulhassan/DecodeBox/commit/76bbed5086d2b0b8eddcc4cbf292c6b2f60787e5))
- **release:** fail closed on missing publication metadata ([`5262859`](https://github.com/noor-ulhassan/DecodeBox/commit/5262859f8ad77ade40a7b55ba8eae0a4992c4a3f))
- **release:** improve contributor attribution and release assets ([`6b6f927`](https://github.com/noor-ulhassan/DecodeBox/commit/6b6f927d3c01d86146756d5383ad321d81fb82ea))
- **release:** improve contributor attribution and release assets ([`e59438b`](https://github.com/noor-ulhassan/DecodeBox/commit/e59438b9dadc5757bf8ee70999ab2d7b5c49a71d))
- **release:** isolate archive publication and verify served application bytes ([`bdf6051`](https://github.com/noor-ulhassan/DecodeBox/commit/bdf6051b2931124d23afa57a50619dc047e99ad4))
- **release:** point notes at the SDK v1 directory ([`f04ca2e`](https://github.com/noor-ulhassan/DecodeBox/commit/f04ca2e8ad6ff4181f4a88e7b3fe5002afc6b104))
- **release:** secure SDK filesystem access and archive recovery ([`2739010`](https://github.com/noor-ulhassan/DecodeBox/commit/2739010fd8d4f750a6d6afaba52a1f0a57901a6d))
- report saved recipe storage failures ([`d5736af`](https://github.com/noor-ulhassan/DecodeBox/commit/d5736af4dbd631b31b0d737ae2704d146aed1522))
- report saved recipe storage failures ([`077c968`](https://github.com/noor-ulhassan/DecodeBox/commit/077c968e1235e2984f22b484d236e1739db66d0e))
- restore mobile menu trigger focus on Shift+Tab ([`3cec283`](https://github.com/noor-ulhassan/DecodeBox/commit/3cec2830580c3941f6d4569fd4c84ae624155f98))
- revalidate saved recipes once operations load ([`1cc1f10`](https://github.com/noor-ulhassan/DecodeBox/commit/1cc1f106528069dacc060d9dbd5b50fae858c02b))
- Scorecard findings, and bugs found by property-based tests ([`58fc3d6`](https://github.com/noor-ulhassan/DecodeBox/commit/58fc3d621a864d33d623febc67bbcbc5bb664dcf))
- Scorecard findings, and bugs found by property-based tests ([`cb72322`](https://github.com/noor-ulhassan/DecodeBox/commit/cb723228fbffb68fc0484ff1e9907e4ad43355a6))
- **sdk:** eliminate filesystem TOCTOU race in integrity checks ([`bbf3def`](https://github.com/noor-ulhassan/DecodeBox/commit/bbf3def80309df554f2240879b52e106c95ecc18))
- **sdk:** enforce GraalJS key ownership and validate JWK imports ([`059a519`](https://github.com/noor-ulhassan/DecodeBox/commit/059a519c39de47d7600125394403c291a5690a13))
- **sdk:** gate Pages publication on verified source and CI ([`19317ab`](https://github.com/noor-ulhassan/DecodeBox/commit/19317ab508fc02629f0908ef3bf695a5dd99e719))
- **sdk:** preserve UTF-8 in classic scripts on legacy pages ([`a9c4253`](https://github.com/noor-ulhassan/DecodeBox/commit/a9c4253aeee328257d3d37ce5f0f1f54cfc89cf5))
- **sdk:** separate latest deployment from official archives ([`e4e5718`](https://github.com/noor-ulhassan/DecodeBox/commit/e4e5718e38846d8aa52f9ae58558447925a9dffc))
- **sdk:** separate latest deployment from official archives ([`3e412d6`](https://github.com/noor-ulhassan/DecodeBox/commit/3e412d6031084bae406c303adda650d8b9a853dd))
- **sdk:** validate opened files before reading on both platforms ([`66546de`](https://github.com/noor-ulhassan/DecodeBox/commit/66546defdfddd98d39bce5db41a4f0612b87ddb1))
- **security:** update vulnerable development dependencies ([`890ce64`](https://github.com/noor-ulhassan/DecodeBox/commit/890ce64f6ff63ac975eeb5d04aa618e9eb71850f))
- **security:** Update vulnerable development dependencies ([`c3aa5cb`](https://github.com/noor-ulhassan/DecodeBox/commit/c3aa5cb8f62977c08fbfdb460a01879c7d07cbfe))
- stop the CSV detection hang, clear CodeQL alerts, fix the mobile output bar ([`35ba77c`](https://github.com/noor-ulhassan/DecodeBox/commit/35ba77cb3d5a427c2429d47d43d56df76ca0be31))
- stop the CSV detection hang, clear CodeQL alerts, fix the mobile output bar ([`74fdb6d`](https://github.com/noor-ulhassan/DecodeBox/commit/74fdb6d19e32cb78dcee05a138b8e41b90fd8329))
- stop the Search view answering for a half-typed query ([`b04a919`](https://github.com/noor-ulhassan/DecodeBox/commit/b04a919ed04a3e11bdf37eb94595cb7f20750178))
- stop the Search view answering for a half-typed query ([`e3706da`](https://github.com/noor-ulhassan/DecodeBox/commit/e3706da11d3e6466a74d8781e5cdf8f1180ceb20))
- validate imported args against operation defs and enforce export version ([`f059f27`](https://github.com/noor-ulhassan/DecodeBox/commit/f059f277698982bdc076c1bca593e1da0a329ef8))
- validate toggle values and preserve safe arg metadata ([`8b62495`](https://github.com/noor-ulhassan/DecodeBox/commit/8b62495741526ffd5eb8caaa6b265583a193834b))

### SDK Distribution

- SDK archive for version `0.4.0` is available in the [SDK v1 directory](https://github.com/OWASP/DecodeBox/tree/gh-pages/sdk/v1).

## [0.3.5](https://github.com/OWASP/DecodeBox/compare/v0.3.4...v0.3.5) (2026-12-05)

### Fixed

- **docs:** preserve portal routes and verify published operation pages ([`9d220ce`](https://github.com/OWASP/DecodeBox/commit/9d220cea24e6ad1e9ed79a8c97b72120f9a42f22), [#57](https://github.com/OWASP/DecodeBox/pull/57))
- **network:** read IPv6 addresses that end in an IPv4 address ([`d9183fc`](https://github.com/OWASP/DecodeBox/commit/d9183fc796534cd63ae1e0a3f89147a4eee9d27b), [#63](https://github.com/OWASP/DecodeBox/pull/63))
- **network:** refuse stray colons in IPv6 addresses ([`42465f8`](https://github.com/OWASP/DecodeBox/commit/42465f8f2f381f3307bce8b731e8b120702f10d2))
- **network:** require :: to stand for at least one IPv6 group ([`4d9e9f9`](https://github.com/OWASP/DecodeBox/commit/4d9e9f91253acd740a68bdb77278571ac402131b))
- **network:** validate embedded IPv4 the same way in both IPv6 parsers ([`f8b736e`](https://github.com/OWASP/DecodeBox/commit/f8b736e251fc47018b22e38be143a4a9831009dd))

## [0.3.4](https://github.com/OWASP/DecodeBox/compare/v0.3.3...v0.3.4) (2026-12-03)

### Fixed

- **encodings:** decode uuencode lines whose trailing spaces were stripped ([`1c961e8`](https://github.com/OWASP/DecodeBox/commit/1c961e87f032bc4d6d2e4b52e4b8a3e4d89f46d3), [#60](https://github.com/OWASP/DecodeBox/pull/60))
- **encodings:** enforce the output limit while uudecoding ([`efb10fb`](https://github.com/OWASP/DecodeBox/commit/efb10fb51a17dd7efb1ca0c75910d7c08e212e5c))
- **engine:** report the correct step after Fork ignores an error ([`86428bc`](https://github.com/OWASP/DecodeBox/commit/86428bce9022a3bd94cb9a309a15cfc67ff50f90), [#67](https://github.com/OWASP/DecodeBox/pull/67))
- **pages:** decouple latest publication from SDK archives ([`69998b4`](https://github.com/OWASP/DecodeBox/commit/69998b4c2b5184bb0e2d96ac7b830921b089940d), [#66](https://github.com/OWASP/DecodeBox/pull/66))
- **release:** fail closed on missing publication metadata ([`5262859`](https://github.com/OWASP/DecodeBox/commit/5262859f8ad77ade40a7b55ba8eae0a4992c4a3f))
- **release:** isolate archive publication and verify served application bytes ([`bdf6051`](https://github.com/OWASP/DecodeBox/commit/bdf6051b2931124d23afa57a50619dc047e99ad4))
- **release:** secure SDK filesystem access and archive recovery ([`2739010`](https://github.com/OWASP/DecodeBox/commit/2739010fd8d4f750a6d6afaba52a1f0a57901a6d))
- **sdk:** eliminate filesystem TOCTOU race in integrity checks ([`bbf3def`](https://github.com/OWASP/DecodeBox/commit/bbf3def80309df554f2240879b52e106c95ecc18))
- **sdk:** gate Pages publication on verified source and CI ([`19317ab`](https://github.com/OWASP/DecodeBox/commit/19317ab508fc02629f0908ef3bf695a5dd99e719))
- **sdk:** separate latest deployment from official archives ([`3e412d6`](https://github.com/OWASP/DecodeBox/commit/3e412d6031084bae406c303adda650d8b9a853dd))
- **sdk:** validate opened files before reading on both platforms ([`66546de`](https://github.com/OWASP/DecodeBox/commit/66546defdfddd98d39bce5db41a4f0612b87ddb1))

## [0.3.3](https://github.com/OWASP/DecodeBox/compare/v0.3.2...v0.3.3) (2026-12-01)

### Fixed

- **encodings:** refuse punctuation in Punycode digits ([`6da262b`](https://github.com/OWASP/DecodeBox/commit/6da262b77f8c81a105559eab3e811164b753fd65), [#51](https://github.com/OWASP/DecodeBox/pull/51))

## [0.3.2](https://github.com/OWASP/DecodeBox/compare/v0.3.1...v0.3.2) (2026-12-01)

### Fixed

- **encodings:** refuse Base45 and Base85 groups that overflow ([`8942e27`](https://github.com/OWASP/DecodeBox/commit/8942e27f14ef576d348c1c8f1be282226ca1b090), [#50](https://github.com/OWASP/DecodeBox/pull/50))
- **security:** update vulnerable development dependencies ([`890ce64`](https://github.com/OWASP/DecodeBox/commit/890ce64f6ff63ac975eeb5d04aa618e9eb71850f), [#52](https://github.com/OWASP/DecodeBox/pull/52))
- **security:** Update vulnerable development dependencies ([`c3aa5cb`](https://github.com/OWASP/DecodeBox/commit/c3aa5cb8f62977c08fbfdb460a01879c7d07cbfe))

## [0.3.1](https://github.com/OWASP/DecodeBox/compare/v0.3.0...v0.3.1) (2026-11-29)

### Fixed

- **mobile:** keep navigation visible in Search and CTF ([`d18362b`](https://github.com/OWASP/DecodeBox/commit/d18362bc688ea75166ceb1a7f610ae2d3e3e0a80), [#47](https://github.com/OWASP/DecodeBox/pull/47))
- **mobile:** keep navigation visible in Search/CTF ([`b22f3f3`](https://github.com/OWASP/DecodeBox/commit/b22f3f335b873a6ae4bd479118652424e7a17537))
- **release:** improve contributor attribution and release assets ([`e59438b`](https://github.com/OWASP/DecodeBox/commit/e59438b9dadc5757bf8ee70999ab2d7b5c49a71d), [#45](https://github.com/OWASP/DecodeBox/pull/45))

## [0.3.0](https://github.com/OWASP/DecodeBox/compare/v0.2.0...v0.3.0) (2026-11-29)

### Added

- introduce standalone JavaScript SDK ([`2e9aa51`](https://github.com/OWASP/DecodeBox/commit/2e9aa51f74d2f2f7c5d7f34f0326fd0235ff52de), [#41](https://github.com/OWASP/DecodeBox/pull/41))
- **sdk:** integrate Java and browser providers with the shared engine ([`5b41c1d`](https://github.com/OWASP/DecodeBox/commit/5b41c1d56bc122daa6a26ae0c2b3a04caa8b0b93))

### Changed

- **repo:** group application entry points and engine regression tests ([`3256e9f`](https://github.com/OWASP/DecodeBox/commit/3256e9fd0dd69a1ca29e191990cb8502fe64ca01))

### Fixed

- add mobile entry and exit for the Search/CTF view ([`b8e555d`](https://github.com/OWASP/DecodeBox/commit/b8e555db5d833eb5df78bbfc56aa8e029213cba9), [#44](https://github.com/OWASP/DecodeBox/pull/44))
- add mobile Search/CTF navigation ([`3223d1d`](https://github.com/OWASP/DecodeBox/commit/3223d1d932f7e001822139b67381f47e92e90b35))
- clear stale recipe message after a successful delete ([`431c440`](https://github.com/OWASP/DecodeBox/commit/431c440bb0cc69dec3c2ab19f5f7d48a8e575780), [#42](https://github.com/OWASP/DecodeBox/pull/42))
- report saved recipe storage failures ([`077c968`](https://github.com/OWASP/DecodeBox/commit/077c968e1235e2984f22b484d236e1739db66d0e))
- **sdk:** enforce GraalJS key ownership and validate JWK imports ([`059a519`](https://github.com/OWASP/DecodeBox/commit/059a519c39de47d7600125394403c291a5690a13))
- **sdk:** preserve UTF-8 in classic scripts on legacy pages ([`a9c4253`](https://github.com/OWASP/DecodeBox/commit/a9c4253aeee328257d3d37ce5f0f1f54cfc89cf5))

## [0.2.0](https://github.com/OWASP/DecodeBox/compare/v0.1.2...v0.2.0) (2026-11-25)

### Added

- add client-side import/export for saved recipes ([`64a6947`](https://github.com/OWASP/DecodeBox/commit/64a6947c6deb7513b5d011b6ffc87e02e4d3c2c4))

### Fixed

- enforce operation-aware import validation and normalization persistence ([`6be1e0f`](https://github.com/OWASP/DecodeBox/commit/6be1e0fa65f00c68fae01735b8adab5e385a50a4))
- fail closed on empty catalogue and keep normalized recipes in sync ([`ea2f60e`](https://github.com/OWASP/DecodeBox/commit/ea2f60ebdbdc5b0211aa885e61e86c40b1b92791))
- guard saved recipe loading during startup ([`9b9c7af`](https://github.com/OWASP/DecodeBox/commit/9b9c7af36c875148cda82ea455f15c8f286b7d69))
- keep malformed recipes dropped while validating imported args ([`3f9a48c`](https://github.com/OWASP/DecodeBox/commit/3f9a48c3f1deedf8570334e26f86ae88f70c83b2))
- preserve toggleString values and validate toggle format separately ([`de495b0`](https://github.com/OWASP/DecodeBox/commit/de495b020c90fd7c9e1e2f91c54720dba50bcfa3))
- revalidate saved recipes once operations load ([`1cc1f10`](https://github.com/OWASP/DecodeBox/commit/1cc1f106528069dacc060d9dbd5b50fae858c02b))
- validate imported args against operation defs and enforce export version ([`f059f27`](https://github.com/OWASP/DecodeBox/commit/f059f277698982bdc076c1bca593e1da0a329ef8))
- validate toggle values and preserve safe arg metadata ([`8b62495`](https://github.com/OWASP/DecodeBox/commit/8b62495741526ffd5eb8caaa6b265583a193834b))

## [0.1.2](https://github.com/OWASP/DecodeBox/compare/v0.1.1...v0.1.2) (2026-11-23)

### Fixed

- make HelpDialog modifier labels platform-aware and drop stopPropagation ([`28cbd2e`](https://github.com/OWASP/DecodeBox/commit/28cbd2eb00f06ed6924619a9526953292f5b262c))
- make keyboard shortcuts work and read correctly on macOS ([`89f72e8`](https://github.com/OWASP/DecodeBox/commit/89f72e8cc93422282b1ad9bc75e28a39ada52152))

## [0.1.1](https://github.com/OWASP/DecodeBox/compare/v0.1.0...v0.1.1) (2026-11-22)

### Fixed

- auto-expand newly created favorites and recent sections ([`7805925`](https://github.com/OWASP/DecodeBox/commit/7805925b543158fe65e4d5486a8b12849bddf431))
- improve sidebar quick-access defaults ([`25e50ae`](https://github.com/OWASP/DecodeBox/commit/25e50aee69509511979e2c53b622a6bb89bd0d29))

## [Unreleased]

Changes planned for the next release will be documented here.

## [0.1.0] - 2026-11-20

Initial public release of OWASP DecodeBox.

### Added

- Added a standalone, self-contained HTML build for offline use.
- Added a DecodeBox screenshot to the README.
- Added a demo video to the README.
- Added GitHub Scorecard workflow configuration.
- Added read-back checks for IP formats written by `change-ip-format`.

### Changed

- Improved automatic IPv4 format detection.
- Improved non-ASCII text matching in search, filtering, and identifier operations.
- Refined project branding and README presentation.
- Updated the project tagline to "Encode. Decode. Identify."
- Set `https://decodebox.owasp.org/` as the official project website.

### Fixed

- Fixed a CSV detection issue that could cause the application to hang.
- Fixed Search view behavior when handling incomplete queries.
- Fixed the mobile output bar.
- Fixed output scrolling behavior.
- Addressed issues identified through property-based testing.
- Resolved reported CodeQL alerts and Scorecard findings.

### Security

- Addressed CodeQL alerts.
- Improved security-related project checks through Scorecard findings and remediation.

### Maintenance

- Updated dependencies through Dependabot monthly maintenance groups.
- Applied dependency updates across multiple ecosystems.

### Contributors

Thanks to everyone who contributed to this release:

- [@m4sh-wacker](https://github.com/m4sh-wacker)
- [@arpitjain099](https://github.com/arpitjain099)
- [Dependabot Bot](https://github.com/apps/dependabot)

---

[0.1.0]: https://github.com/OWASP/DecodeBox/releases/tag/v0.1.0
