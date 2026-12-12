# Graph Report - .  (2026-12-12)

## Corpus Check
- label mode - file stats not available

## Summary
- 2640 nodes · 6574 edges · 140 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 2026 · imports: 1218 · imports_from: 961 · calls: 847 · MODIFIES: 822 · PARENT_OF: 258 · ON_BRANCH: 200 · re_exports: 128 · method: 111 · inherits: 2 · rationale_for: 1


## Graph Freshness
- Built from Git commit: `815f692`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `Operation` - 79 edges
2. `OperationError` - 79 edges
3. `arg()` - 71 edges
4. `asBytes()` - 68 edges
5. `getOperation()` - 60 edges
6. `bake()` - 51 edges
7. `Recipe` - 51 edges
8. `bytesToLatin1()` - 39 edges
9. `t` - 30 edges
10. `useStore` - 29 edges

## Surprising Connections (you probably didn't know these)
- `00b15b5 Merge pull request #90 from ARYAN0-work/fix/subsection-ignored-error-state` --PARENT_OF--> `c44666f Merge pull request #86 from VISHNU0906/fix/filetime-keep-milliseconds`  [EXTRACTED]
  git → git  _Bridges community 1 → community 89_
- `03d038b docs(sdk): clarify analysis truncation behavior` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 19 → community 1_
- `059a519 fix(sdk): enforce GraalJS key ownership and validate JWK imports` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 14 → community 1_
- `059a519 fix(sdk): enforce GraalJS key ownership and validate JWK imports` --PARENT_OF--> `28510b3 docs(sdk): lead with hosted browser integration and explain distribution paths`  [EXTRACTED]
  git → git  _Bridges community 14 → community 43_
- `05f0435 Merge pull request #36 from mannubaveja007/fix/issue-35-recipe-import-export` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 4 → community 1_

## Communities

### Community 0 - "SDK Release And Pages History"
Cohesion: 0.08
Nodes (63): 19317ab fix(sdk): gate Pages publication on verified source and CI, 2739010 fix(release): secure SDK filesystem access and archive recovery, 3e412d6 fix(sdk): separate latest deployment from official archives, 405b075 chore(ci): remove completed SDK archive retirement workflow, 4b28f02 test(sdk): accept O_NOFOLLOW ELOOP error on Linux symlinks, 5262859 fix(release): fail closed on missing publication metadata, 66546de fix(sdk): validate opened files before reading on both platforms, 69998b4 fix(pages): decouple latest publication from SDK archives (+55 more)

### Community 1 - "Main Branch Merge History"
Cohesion: 0.06
Nodes (69): main, 00b15b5 Merge pull request #90 from ARYAN0-work/fix/subsection-ignored-error-state, 01639ed docs: Add two-column video showcase to README, 062390a Merge pull request #56 from OWASP/release-please--branches--main--components--owasp-decodebox, 0f2e95e Merge remote-tracking branch 'upstream/main' into docs/developer-portal, 12e8069 Merge branch 'main' into fix/punycode-non-basic-digit, 1643b1e Merge branch 'main' into fix/base45-base85-group-range, 195c13f Merge pull request #62 from OWASP/dependabot/monthly_maintenance-fd08e55784 (+61 more)

### Community 2 - "Developer Portal Docs History"
Cohesion: 0.05
Nodes (49): 352ba41 docs: link ZAP releases and invite extension submissions, 4a672b8 Check portal links at the build and deploy stages, 4b3068b docs: simplify portal navigation and ZAP setup, 79a4c08 Use static HTML URLs for documentation search results, 8a4e88b Merge pull request #76 from OWASP/codex/portal-navigation-cleanup, 8a9c706 Verify SDK exports and serve the local SDK without copying it, 91c1bc5 docs: record the shared developer portal draft PR, 9930f96 docs: document the released ZAP add-on and verified SDK compatibility (+41 more)

### Community 3 - "SDK Playground Codec Lab"
Cohesion: 0.07
Nodes (44): b058f1e docs: fix SDK playground integration and verification, cb05bf3 Give playground controls concise accessible names, d6dc599 Merge pull request #58 from mannubaveja007/docs/sdk-playgrounds, e9718a4 Add SDK-powered developer playgrounds, ArgumentField(), Props, CodecLab(), codecs (+36 more)

### Community 4 - "Saved Recipe Import Export"
Cohesion: 0.08
Nodes (43): 05f0435 Merge pull request #36 from mannubaveja007/fix/issue-35-recipe-import-export, 077c968 fix: report saved recipe storage failures, 1cc1f10 fix: revalidate saved recipes once operations load, 341750b chore(release): OWASP DecodeBox v0.2.0, 3f9a48c fix: keep malformed recipes dropped while validating imported args, 431c440 fix: clear stale recipe message after a successful delete, 64a6947 feat: add client-side import/export for saved recipes, 6be1e0f fix: enforce operation-aware import validation and normalization persistence (+35 more)

### Community 5 - "AMF And Operation Registry"
Cohesion: 0.05
Nodes (30): bytesToLatin1(), amfOperations, Json, Traits, writeAmf3(), writeAmf3String(), blockCipherOperations, charsetOperations (+22 more)

### Community 6 - "Charset Definitions"
Cohesion: 0.07
Nodes (42): AVAILABLE, BY_NAME, CHARSET_NAMES, CharsetDefinition, CP1252_C1, CP1252_IS_HONEST, decodeCharset(), decodeCp1252() (+34 more)

### Community 7 - "Alphabet Hints And Caesar"
Cohesion: 0.10
Nodes (41): ALPHABET_RULES, AlphabetHint, alphabetHints(), AlphabetRule, compact(), bestShift(), CaesarGuess, caesarShift() (+33 more)

### Community 8 - "Block Cipher Modes"
Cohesion: 0.07
Nodes (38): BLOCK_MODES, checkIv(), decryptBlocks(), encryptBlocks(), increment(), pad(), PADDING_OPTIONS, unpad() (+30 more)

### Community 9 - "Header Docs And Hotkeys"
Cohesion: 0.08
Nodes (18): 5adaa7e feat: add documentation access and mobile header navigation, b02360a Merge pull request #70 from OWASP/release-please--branches--main--components--owasp-decodebox, bfd13e6 Merge main into release notes and preserve tagged SDK assets, c0038d6 Merge pull request #72 from OWASP/feat/docs-mobile-security-polish, Header(), action(), checkLinks(), labels (+10 more)

### Community 10 - "Entropy Profile And Find"
Cohesion: 0.11
Nodes (31): bandOf(), EntropyBand, EntropyBucket, entropyProfile(), standoutRegions(), DEFAULT_FIND_OPTIONS, escapeLiteral(), findInLayers() (+23 more)

### Community 11 - "Byte Conversion And Ciphers"
Cohesion: 0.08
Nodes (25): asBytes(), latin1ToBytes(), toBytes(), affine(), cipherOperations, modInverse(), RotateOptions, KEY_FORMATS (+17 more)

### Community 12 - "BSON CBOR MsgPack Formats"
Cohesion: 0.09
Nodes (21): binaryFormatOperations, checkDepth(), decodeBsonDocument(), decodeCbor(), decodeMsgpack(), encodeBsonDocument(), encodeBsonValue(), encodeCbor() (+13 more)

### Community 13 - "Bombe Enigma Solver"
Cohesion: 0.08
Nodes (31): A, bombe(), bombeOperations, buildMenu(), buildTables(), letters(), Menu, report() (+23 more)

### Community 14 - "GraalJS Java SDK Bridge"
Cohesion: 0.11
Nodes (28): 059a519 fix(sdk): enforce GraalJS key ownership and validate JWK imports, javaBytes(), jsBytes(), aes, crypt(), derive(), encryption, hashName() (+20 more)

### Community 15 - "Delimiters And Base Encodings"
Cohesion: 0.06
Nodes (20): DELIMITER_OPTIONS, delimiterFor(), DELIMITERS, splitOnAnyDelimiter(), adaptBias(), B62_ALPHABETS, B62_OPTIONS, B85_ALPHABETS (+12 more)

### Community 16 - "Artefact And Hash Identification"
Cohesion: 0.08
Nodes (22): ArtefactRule, ARTEFACTS, identifyArtefact(), isTerminal(), bareHexMatches(), BY_BYTE_LENGTH, BY_HEX_LENGTH, identifyHash() (+14 more)

### Community 17 - "Detection Result Panels"
Cohesion: 0.11
Nodes (18): t, AlternativeInterpretations(), DetectionStrip(), HashBand(), isJson(), OutputPane(), Pane(), Props (+10 more)

### Community 18 - "Input Pane And Entropy"
Cohesion: 0.08
Nodes (19): container, encodeInput(), INPUT_ENCODINGS, BAND_COLOUR, EntropyStrip(), InputPane(), Dialog(), Props (+11 more)

### Community 19 - "Decode Path Exploration"
Cohesion: 0.10
Nodes (27): Budget, decodeBest(), Decoded, exhausted(), explore(), extendPath(), fromSpine(), makeNode() (+19 more)

### Community 20 - "LZMA Compression"
Cohesion: 0.11
Nodes (18): compress(), decodeLength(), decompress(), encodeLength(), findMatch(), LengthModel, lenToPosState(), literalState() (+10 more)

### Community 21 - "Workspace Layout And Tabs"
Cohesion: 0.08
Nodes (15): useIsDesktop(), useMediaQuery(), EditorTab, EditorTabs(), Props, Splitter(), Workspace(), ArgControl() (+7 more)

### Community 22 - "App Store And Analysis Hook"
Cohesion: 0.11
Nodes (18): 3223d1d Merge pull request #44 from mannubaveja007/fix/issue-39-mobile-ctf-navigation, b22f3f3 Merge pull request #47 from OWASP/fix/mobile-search-navigation, b8e555d fix: add mobile entry and exit for the Search/CTF view, d18362b fix(mobile): keep navigation visible in Search and CTF, HEX, passes, useAnalysis(), watchInput() (+10 more)

### Community 23 - "AES And Key Derivation"
Cohesion: 0.10
Nodes (21): aes(), expandKey(), RCON, { SBOX, INVERSE_SBOX }, BlockCipher, digest(), evpBytesToKey(), HASHES (+13 more)

### Community 24 - "ASN1 Certificate Parsing"
Cohesion: 0.15
Nodes (28): ASN1_FORMAT_ARG, ASN1_INPUT_FORMATS, asn1Operations, decodeOid(), describeExtension(), describePublicKey(), DN_SHORT, findOid() (+20 more)

### Community 25 - "MD2 MD4 Digests"
Cohesion: 0.10
Nodes (28): digestOperations, hexLE32(), md2(), MD2_S, md4(), MD4_R2, MD4_R3, MD4_S1 (+20 more)

### Community 26 - "Operation Types And Avro"
Cohesion: 0.11
Nodes (23): OperationArg, OperationDef, avroOperations, collectNames(), fullName(), Json, MAGIC, Named (+15 more)

### Community 27 - "BLAKE3 Hash"
Cohesion: 0.13
Nodes (16): blake3(), blake3Operations, chainingValue(), ChunkState, compress(), deriveKey(), g(), Hasher (+8 more)

### Community 28 - "Recipe Text Parsing"
Cohesion: 0.12
Nodes (21): 0623db2 Merge pull request #97 from munazzaghazali7-hash/fix/share-size-limit, e7a65a0 test(share): reproduce issue #94 at the exact size boundary, fc5f403 fix(share): reject payloads too large to open, ops(), steps(), fromText(), ParseResult, TextStep (+13 more)

### Community 29 - "Bzip2 Compression"
Cohesion: 0.11
Nodes (17): applyRle(), BitReader, BitWriter, buildTable(), burrowsWheeler(), bzip2Operations, canonicalCodes(), codeLengths() (+9 more)

### Community 30 - "IPv6 Network Helpers"
Cohesion: 0.15
Nodes (21): 0beb12d fix(network): read shorthand IPv4 addresses like 127.1, 35194f6 fix(network): keep every value of a repeated query name in parse-uri JSON, 4ac71aa Merge pull request #80 from VISHNU0906/fix/cidr-leading-zero-octets, 5a2976e Merge pull request #83 from VISHNU0906/fix/ipv4-shorthand, 8f4e3a0 fix(network): read octal and hex octets in a dotted IPv4 address, a4cddab fix(network): refuse leading-zero octets in a CIDR block, baa7cd2 Merge pull request #79 from VISHNU0906/fix/dotted-ip-octal-hex-octets, c49c406 Merge pull request #82 from VISHNU0906/fix/parse-uri-repeated-query-names (+13 more)

### Community 31 - "Charts And Bitmap Font"
Cohesion: 0.10
Nodes (19): drawText(), glyphFor(), GLYPHS, textWidth(), Image, setPixel(), chartOperations, clipToImage() (+11 more)

### Community 32 - "Public Key Formats"
Cohesion: 0.13
Nodes (24): algorithmFor(), CURVE_SIZES, CURVES, decodeInput(), der(), derLength(), encodeOutput(), Family (+16 more)

### Community 33 - "Docs Mobile Menu"
Cohesion: 0.13
Nodes (18): profiles, 210bef5 Merge pull request #95 from mannubaveja007/fix/issue-89-fork-escapes, 2b1a27a test(flow): cover disabled jump targets, 2c4f12f Merge pull request #92 from OWASP/fix/mobile-menu-second-tap-ci, 39c23e2 ci: test mobile navigation on Windows Server 2025, 54354b1 refactor(ci): consolidate and optimize CI/CD architecture, 5923ebd Merge pull request #93 from OWASP/refactor/consolidate-ci-cd, 5cd0d5a fix(flow): ignore disabled jump labels (+10 more)

### Community 34 - "Detection Scoring And IPv4"
Cohesion: 0.16
Nodes (17): randomId(), hasNonAscii(), hexPrefix(), lookahead(), magicMatches(), Measurements, passesCriteria(), scoreOutput() (+9 more)

### Community 35 - "Arithmetic And Bitwise Ops"
Cohesion: 0.10
Nodes (11): ARITHMETIC_DELIM_OPTIONS, ARITHMETIC_DELIMITERS, arithmeticDelimiter(), arithmeticOperations, KEY_ARG, NumberList, parseNumbers(), SET_ARGS (+3 more)

### Community 36 - "Evidence And CTF View"
Cohesion: 0.12
Nodes (10): CopyChip(), FindingCard(), IndicatorList(), SEVERITY_COLOUR, severityIcon(), CtfView(), KIND_COLOUR, KIND_ICON (+2 more)

### Community 37 - "Embedded Data Detection"
Cohesion: 0.14
Nodes (15): 7826e76 fix: prevent embedded candidate starvation, ca27bc6 fix(detection): ensure fair embedded candidate processing, acceptable(), CandidateState, CandidateWindow, confidenceOf(), decodeCandidate(), Embedded (+7 more)

### Community 38 - "Structured CSV JSON XML"
Cohesion: 0.11
Nodes (9): removeAll(), BACKSLASH, CSV_DELIMITERS, structuredOperations, DELIMITER_OPTIONS, DELIMITERS, SMART_CHARACTERS, textOperations (+1 more)

### Community 39 - "Bech32 Base92 Alphabets"
Cohesion: 0.12
Nodes (16): alphabetOperations, base92Char(), base92Value(), BECH32_GENERATOR, bech32Constant(), bech32Decode(), Bech32Decoded, bech32Encode() (+8 more)

### Community 40 - "TLS JA3 JA4 Fingerprints"
Cohesion: 0.11
Nodes (17): alpnFingerprint(), ClientHello, fingerprintOutput(), handshakeBytes(), hassh(), hex4(), hexList(), INPUT_FORMATS (+9 more)

### Community 41 - "Docs Build Link Checker"
Cohesion: 0.15
Nodes (20): anchors, anchorsOf(), checkBuild(), checkHomepageFragments(), checkMarkup(), checkReference(), collectAnchors(), dist (+12 more)

### Community 42 - "Plain Language Explanation"
Cohesion: 0.16
Nodes (19): article(), ARTICLES, asNoun(), capitalise(), count(), describeEnding(), describeIndicators(), describeWrapping() (+11 more)

### Community 43 - "SDK Platform Providers"
Cohesion: 0.19
Nodes (11): 28510b3 docs(sdk): lead with hosted browser integration and explain distribution paths, 2e9aa51 Merge pull request #41 from OWASP/feat/javascript-sdk, 5b41c1d feat(sdk): integrate Java and browser providers with the shared engine, browserProvider, createGraalProvider(), installProvider(), checkSize(), Compression (+3 more)

### Community 44 - "Blowfish PRESENT Legacy Ciphers"
Cohesion: 0.12
Nodes (11): BLOWFISH_TABLES, IO_FORMATS, legacyCipherOperations, PRESENT_INVERSE, PRESENT_SBOX, RC2_PITABLE, rc6(), readData() (+3 more)

### Community 45 - "Argon2 Password Hash"
Cohesion: 0.16
Nodes (15): argon2(), argon2Operations, Argon2Options, Block, blockFromBytes(), blockToBytes(), compress(), concat() (+7 more)

### Community 46 - "Twofish Cipher"
Cohesion: 0.14
Nodes (16): cipherArgs(), byteOf(), h(), MDS, mdsMultiply(), multiply(), Q0, Q0_BOXES (+8 more)

### Community 47 - "Network Packet Decoding"
Cohesion: 0.11
Nodes (8): be16(), checksumLine(), ETHERTYPES, INPUT_FORMATS, internetChecksum(), packetOperations, PROTOCOLS, TCP_FLAGS

### Community 48 - "Huffman Bit Reader"
Cohesion: 0.14
Nodes (8): BitReader, buildHuffman(), decodeItem(), decodeSymbol(), decompressHuffman(), decompressLz77(), grow(), Input

### Community 49 - "Generic BaseN Alphabet Codec"
Cohesion: 0.21
Nodes (15): allAccepted(), Alphabet, decodeBaseN(), DecodeOptions, digitOf(), digitTable(), encodeBaseN(), expandAlphabet() (+7 more)

### Community 50 - "ZIP LZ4 Archives"
Cohesion: 0.16
Nodes (10): archiveOperations, Bytes, CRC_TABLE, lz4CompressBlock(), lz4DecompressBlock(), lznt1Decompress(), LZSTRING_FORMATS, LZSTRING_KEYS (+2 more)

### Community 51 - "Image Processing Operations"
Cohesion: 0.12
Nodes (5): CHANNELS, fit(), imageOperations, resize(), sample()

### Community 52 - "Markup And XPath"
Cohesion: 0.14
Nodes (16): descendants(), Element, evaluateXPath(), isElement(), markupOperations, Node, parseSimple(), RAW_TEXT_ELEMENTS (+8 more)

### Community 53 - "Site Classical CTF Tests"
Cohesion: 0.12
Nodes (7): notFound, 3256e9f refactor(repo): group application entry points and engine regression tests, hints(), Entry, recipe(), run(), PROSE

### Community 54 - "Operation Errors And Compare"
Cohesion: 0.12
Nodes (9): OperationError, compareOperations, DiffPart, FuzzyWeights, SAMPLE_DELIM_OPTIONS, SAMPLE_DELIMITERS, asBinary(), compressionOperations (+1 more)

### Community 55 - "CRC And Fletcher Checksums"
Cohesion: 0.14
Nodes (11): checksumOperations, crc(), CRC_ALGORITHMS, CRC_MODELS, CRC_TABLES, CRC_WIDTHS, crcBitwise(), CrcModel (+3 more)

### Community 56 - "Date Time Formatting"
Cohesion: 0.12
Nodes (12): buildParser(), BUILT_IN_FORMATS, dateTimeFormatOperations, DAYS, Fields, formatDateTime(), MONTHS, parseDateTime() (+4 more)

### Community 57 - "Verified Operation Vectors Tests"
Cohesion: 0.18
Nodes (14): 1c961e8 Merge pull request #60 from VISHNU0906/fix/uudecode-stripped-trailing-spaces, 8c814ce chore(release): OWASP DecodeBox v0.3.4, b1bd27a fix(encodings): decode uuencode lines whose trailing spaces were stripped, b87f00f Merge pull request #68 from OWASP/release-please--branches--main--components--owasp-decodebox, efb10fb fix(encodings): enforce the output limit while uudecoding, bytesOut(), Entry, recipe() (+6 more)

### Community 58 - "Byte Rendering Helpers"
Cohesion: 0.16
Nodes (14): bytesToText(), describeCharset(), formatBytes(), previewText(), renderText(), truncate(), tryDecodeUtf8(), BS (+6 more)

### Community 59 - "PNG BMP Image Codec"
Cohesion: 0.20
Nodes (16): chunk(), clone(), crc32(), CRC_TABLE, decodeBmp(), decodeImage(), decodePng(), deflate() (+8 more)

### Community 60 - "AMF Decoder"
Cohesion: 0.26
Nodes (7): amf0Object(), amf0Value(), amf3String(), amf3Traits(), amf3Value(), isoDate(), Reader

### Community 61 - "Ascon AEAD"
Cohesion: 0.29
Nodes (14): absorbAssociated(), Aead, asconDecrypt(), asconEncrypt(), asconHash(), asconOperations, constantFor(), finalise() (+6 more)

### Community 62 - "Code Beautify Minify"
Cohesion: 0.14
Nodes (8): codeTidyOperations, COMBINATION, DECODE_TABLE, escapeHtml(), renderInline(), renderMarkdown(), SQL_BREAK_BEFORE, Token

### Community 63 - "File Format Inspection"
Cohesion: 0.20
Nodes (15): ascii(), ELF_MACHINES, ELF_TYPES, EXIF_TAGS, extractZipEntry(), fileOperations, ImageInfo, PE_MACHINES (+7 more)

### Community 64 - "Lorenz Tunny Cipher"
Cohesion: 0.13
Nodes (11): CHI_LENGTHS, fromTunny(), ITA2_FIGURES, ITA2_LETTERS, lorenzOperations, MU_LENGTHS, PSI_LENGTHS, readCodes() (+3 more)

### Community 65 - "YARA Rule Matching"
Cohesion: 0.19
Nodes (14): Context, escapeRegex(), findMatches(), hexToRegex(), parseCondition(), parseMeta(), parseRules(), parseStrings() (+6 more)

### Community 66 - "Public Analyse Inspect API"
Cohesion: 0.20
Nodes (12): analyse(), autoDecode(), AutoDecodeOptions, detect(), measure(), inspect(), Inspection, InspectOptions (+4 more)

### Community 67 - "Base32 58 64 Alphabets"
Cohesion: 0.15
Nodes (9): BASE32_ALPHABETS, BASE64_ALPHABETS, NamedAlphabet, optionsFor(), B58_ALPHABETS, B58_OPTIONS, dataFormatOperations, HEX_DELIMITERS (+1 more)

### Community 68 - "Recipe Bake Engine"
Cohesion: 0.20
Nodes (14): applyRegisters(), argValue(), bake(), buildRegex(), classify(), execute(), findMerge(), FORK_ESCAPES (+6 more)

### Community 69 - "ELF Plist Binary Inspect"
Cohesion: 0.14
Nodes (11): binaryInspectOperations, ELF_MACHINES, ELF_OS, ELF_TYPES, hex(), Json, readBinaryPlist(), Reader (+3 more)

### Community 70 - "YAML Parser"
Cohesion: 0.21
Nodes (14): blockScalar(), emit(), emitScalar(), Json, Line, needsQuotes(), parseBlock(), parseFlow() (+6 more)

### Community 71 - "Recipe Archive YARA Tests"
Cohesion: 0.17
Nodes (11): Recipe, Entry, raw(), recipe(), run(), Entry, recipe(), run() (+3 more)

### Community 72 - "PGP Packet Parsing"
Cohesion: 0.20
Nodes (13): CURVES, describeKey(), describeSignature(), fingerprint(), HASH_ALGORITHMS, hex(), isoDate(), Packet (+5 more)

### Community 73 - "Auto Decode Short Input"
Cohesion: 0.22
Nodes (12): byteLength(), continuation(), DEFAULT_OPTIONS, ending(), looksLikeText(), NOTES, PlainReason, settle() (+4 more)

### Community 74 - "File Signatures And Entropy"
Cohesion: 0.21
Nodes (12): printableRatio(), shannonEntropy(), fileSignatureOf(), hexAt(), KIND_BY_EXTENSION, kindOf(), matchSignature(), Signature (+4 more)

### Community 75 - "Bake ASN1 Twofish Tests"
Cohesion: 0.18
Nodes (9): bake(), Entry, recipe(), run(), recipe(), run(), Entry, recipe() (+1 more)

### Community 76 - "BLAKE2 Hashes"
Cohesion: 0.16
Nodes (11): blake2b(), blake2s(), blakeOperations, ENCODING_ARG, IV32, IV64, KEY_ARG, MIX (+3 more)

### Community 77 - "Casing And String Escapes"
Cohesion: 0.15
Nodes (9): casingOperations, escapeCodePoint(), EscapeOptions, escapeString(), FROM_LEET, LEET, NAMED_ESCAPES, QUOTE_CHARS (+1 more)

### Community 78 - "Fuzzy Hashing"
Cohesion: 0.23
Nodes (12): compareFuzzy(), editDistance(), eliminateSequences(), fnv(), fuzzyHashOperations, hasCommonSubstring(), HASH_ARGS, parse() (+4 more)

### Community 79 - "MD5 CRC Adler Hashing"
Cohesion: 0.14
Nodes (8): adler32(), CRC32_TABLE, fletcher16(), HASH_NAMES, hashingOperations, md5(), MD5_K, MD5_S

### Community 80 - "Number Base And BCD"
Cohesion: 0.14
Nodes (7): BCD_FORMATS, BCD_SCHEME_OPTIONS, BCD_SCHEMES, FLOAT_SIZES, NUMBER_DELIM_OPTIONS, NUMBER_DELIMITERS, numberOperations

### Community 81 - "Protobuf And TLS Cursor"
Cohesion: 0.23
Nodes (8): bytesToHex(), Cursor, decodeProtobuf(), firstAlpnValue(), highestSupportedVersion(), isGrease(), joinNonGrease(), readClientHello()

### Community 82 - "Property Based Tests"
Cohesion: 0.14
Nodes (10): anyBytes, anyText, BYTE_ROUND_TRIPS, leadingZeros, numberLists, randomBytes, repeatedBytes, repeatedWords (+2 more)

### Community 83 - "Chain Summary Description"
Cohesion: 0.26
Nodes (12): chainConfidence(), chainPreview(), ChainRun, describeChain(), describePath(), describeRuns(), lastLayer(), summariseChain() (+4 more)

### Community 84 - "Avro Binary Reader"
Cohesion: 0.28
Nodes (4): logical(), Reader, readValue(), typeOf()

### Community 85 - "Audio Metadata Tags"
Cohesion: 0.22
Nodes (9): decodeText(), FRAME_NAMES, metadataOperations, readFlac(), readId3v2(), readRiff(), readVorbisComments(), stripNulls() (+1 more)

### Community 86 - "Sequences And Lorem"
Cohesion: 0.18
Nodes (8): LINE_DELIM_OPTIONS, LINE_DELIMITERS, LOREM_WORDS, loremSentence(), loremWords(), SENTENCE_LENGTHS, sentenceStart(), sequenceOperations

### Community 87 - "Whirlpool Hash"
Cohesion: 0.19
Nodes (10): byteOf(), compress(), E, R, ROUND_CONSTANTS, SBOX, TABLES, transform() (+2 more)

### Community 88 - "Metadata Tests"
Cohesion: 0.26
Nodes (10): ascii(), big32(), Entry, frame(), id3v1(), id3v2(), recipe(), run() (+2 more)

### Community 89 - "Date Time Operations"
Cohesion: 0.21
Nodes (7): c44666f Merge pull request #86 from VISHNU0906/fix/filetime-keep-milliseconds, ec49236 fix(datetime): keep the milliseconds when converting Windows FILETIME, dateTimeOperations, WEEKDAYS, Entry, recipe(), run()

### Community 90 - "HAS160 And More Hashes"
Cohesion: 0.20
Nodes (9): ALL_HASHES, has160(), HAS160_CONSTANTS, HAS160_EXPANSION, HAS160_ORDER, HAS160_ROTATIONS, HAS160_SHIFTS, moreHashOperations (+1 more)

### Community 91 - "HOTP TOTP"
Cohesion: 0.25
Nodes (9): counterBytes(), fromBase32(), fromHex(), HASH_ARG, hotp(), otpOperations, requireSubtle(), SECRET_ARG (+1 more)

### Community 92 - "Unit Conversion"
Cohesion: 0.18
Nodes (6): AREA, DATA, DISTANCE, MASS, SPEED, unitOperations

### Community 93 - "Avro Tests"
Cohesion: 0.29
Nodes (10): container(), decode(), deflateRaw(), Entry, recipe(), run(), SYNC, text() (+2 more)

### Community 94 - "Indicator Extraction Defang"
Cohesion: 0.24
Nodes (9): clip(), defang(), extractIndicators(), mergeIndicators(), NEEDS_DEFANG, Rule, RULES, Indicator (+1 more)

### Community 95 - "Release Link Check Script"
Cohesion: 0.27
Nodes (9): 3281e2c Assert the SDK note text without matching a bare hostname, 4ffe906 Require every archived SDK asset before resuming link checks, 6bdc5b0 fix(docs): exclude a pending milestone SDK archive from the link check, 8c86e86 Summarize the SDK archive location in release notes, a974480 Keep the pending archive link check narrowly scoped, f3f8602 Label the stable SDK archive directory in release notes, manifest_tag(), pending_remap() (+1 more)

### Community 96 - "Readability And Magic"
Cohesion: 0.24
Nodes (8): containsMarker(), EXPECTED, isCleanText(), MARKERS, printableTextRatio(), readability(), Chain, magicOperations

### Community 97 - "Geohash And Coordinates"
Cohesion: 0.22
Nodes (5): checkRange(), FORMATS, geoOperations, parseDegrees(), Point

### Community 98 - "WebCrypto Symmetric Ciphers"
Cohesion: 0.24
Nodes (7): importKey(), KEY_SIZES, MODE_OPTIONS, parseBytes(), readArg(), requireSubtle(), symmetricOperations

### Community 99 - "Detection Strength Tests"
Cohesion: 0.25
Nodes (5): 3a0c058 perf: optimize embedded candidate overlap checks, ee737a4 test: stress embedded candidate overlap detection, fa51cf7 test: cover embedded candidate starvation limits, evidenceFor(), shortCandidates()

### Community 100 - "Brute Force XOR ROT"
Cohesion: 0.42
Nodes (8): bruteForce(), evidenceFor(), rotate(), rotStep(), uid(), xorAll(), xorStep(), Evidence

### Community 101 - "AMF Encoder"
Cohesion: 0.33
Nodes (2): writeAmf0(), Writer

### Community 102 - "Keccak SHA3"
Cohesion: 0.28
Nodes (6): keccakOperations, permute(), ROTATIONS, rotl64(), ROUND_CONSTANTS, sponge()

### Community 103 - "Prime Numbers"
Cohesion: 0.28
Nodes (6): isProbablePrime(), OUTPUT_FORMATS, power(), primeOperations, randomBelow(), SMALL_PRIMES

### Community 104 - "Catalogue PE ZIP Tests"
Cohesion: 0.42
Nodes (8): buildPe(), buildZip(), byte(), Entry, le16(), le32(), recipe(), run()

### Community 105 - "Fake GH Test Script"
Cohesion: 0.43
Nodes (6): 3156bec Merge pull request #43 from OWASP/release-please--branches--main--components--owasp-decodebox, 4553ed2 ci: harden release tooling and recovery, 6b6f927 Merge pull request #45 from OWASP/fix/release-contributor-attribution, 70fb57a chore(release): OWASP DecodeBox v0.3.0, 953743c Merge pull request #28 from OWASP/ci/enrich-github-release-notes, e59438b fix(release): improve contributor attribution and release assets

### Community 106 - "Detection ReDoS Network Tests"
Cohesion: 0.25
Nodes (3): detect(), inspect(), Layer

### Community 107 - "Image MIME Signatures"
Cohesion: 0.43
Nodes (5): imageMimeOf(), imageMime(), isBmp(), isPng(), PNG_MAGIC

### Community 108 - "Recipe Step Reorder"
Cohesion: 0.57
Nodes (5): dropTarget(), finalIndex(), seamAt(), Span, spans

### Community 109 - "Binary Formats Tests"
Cohesion: 0.38
Nodes (4): Entry, raw(), recipe(), run()

### Community 110 - "Data Format Tests"
Cohesion: 0.43
Nodes (5): Entry, failure(), rawRun(), recipe(), run()

### Community 111 - "Fuzzy Hash Tests"
Cohesion: 0.33
Nodes (6): BASE, EDITED, Entry, OTHER, recipe(), run()

### Community 112 - "Lorenz Tests"
Cohesion: 0.33
Nodes (5): Entry, LENGTHS, recipe(), run(), WHEELS

### Community 113 - "Web Worker Client"
Cohesion: 0.33
Nodes (6): ensureWorker(), offload(), pending, Unposted, workerActive(), WorkerCall

### Community 114 - "Explain And Find Tests"
Cohesion: 0.33
Nodes (1): analyse()

### Community 115 - "Operations Pane Tests"
Cohesion: 0.40
Nodes (2): folder(), folders()

### Community 116 - "AMF Tests"
Cohesion: 0.53
Nodes (5): decode(), encodeHex(), Entry, recipe(), run()

### Community 117 - "Binary Inspect Tests"
Cohesion: 0.40
Nodes (5): Entry, EXPECTED, recipe(), run(), XML_PLIST

### Community 118 - "BLAKE3 Tests"
Cohesion: 0.40
Nodes (3): Entry, recipe(), run()

### Community 119 - "Chart Tests"
Cohesion: 0.47
Nodes (5): Entry, picture(), recipe(), run(), SERIES

### Community 120 - "PGP Tests"
Cohesion: 0.40
Nodes (5): ED_KEY, Entry, recipe(), RSA_KEY, run()

### Community 121 - "Argon2 Tests"
Cohesion: 0.50
Nodes (3): Entry, recipe(), run()

### Community 122 - "Ascon Tests"
Cohesion: 0.50
Nodes (4): AEAD, Entry, recipe(), run()

### Community 123 - "Block Cipher Tests"
Cohesion: 0.50
Nodes (3): Entry, recipe(), run()

### Community 124 - "Bzip2 Tests"
Cohesion: 0.60
Nodes (4): Entry, recipe(), run(), unbzip()

### Community 125 - "GOST Tests"
Cohesion: 0.50
Nodes (4): Entry, recipe(), run(), SBOXES

### Community 126 - "Image Tests"
Cohesion: 0.60
Nodes (4): Entry, pixels(), recipe(), run()

### Community 127 - "Legacy Cipher Tests"
Cohesion: 0.50
Nodes (3): Entry, recipe(), run()

### Community 128 - "More Hashes Tests"
Cohesion: 0.50
Nodes (3): Entry, recipe(), run()

### Community 129 - "Stream Cipher Tests"
Cohesion: 0.50
Nodes (3): Entry, recipe(), run()

### Community 130 - "Utils Tests"
Cohesion: 0.60
Nodes (4): Entry, failure(), recipe(), run()

### Community 131 - "YAML Tests"
Cohesion: 0.60
Nodes (4): Entry, recipe(), run(), toJson()

### Community 132 - "Geo Prime Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 133 - "KDF Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 134 - "LZMA Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 135 - "Markup Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 136 - "OTP Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 137 - "Public Key Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 138 - "TLS Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

### Community 139 - "Xpress Tests"
Cohesion: 0.67
Nodes (3): Entry, recipe(), run()

## Knowledge Gaps
- **538 isolated node(s):** `Lychee config for a Release Please PR whose new tag has not been published.`, `Props`, `operations`, `codecs`, `Sdk` (+533 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `AMF Encoder`** (2 nodes): `writeAmf0()`, `Writer`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Explain And Find Tests`** (1 nodes): `analyse()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Operations Pane Tests`** (2 nodes): `folder()`, `folders()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `OperationError` connect `Operation Errors And Compare` to `AES And Key Derivation`, `Generic BaseN Alphabet Codec`, `Recipe Bake Engine`, `Block Cipher Modes`, `Charset Definitions`, `PNG BMP Image Codec`, `Operation Types And Avro`, `Bech32 Base92 Alphabets`, `AMF And Operation Registry`, `ZIP LZ4 Archives`, `Argon2 Password Hash`, `Arithmetic And Bitwise Ops`, `Ascon AEAD`, `ASN1 Certificate Parsing`, `BSON CBOR MsgPack Formats`, `ELF Plist Binary Inspect`, `BLAKE2 Hashes`, `BLAKE3 Hash`, `Bombe Enigma Solver`, `Bzip2 Compression`, `Casing And String Escapes`, `Charts And Bitmap Font`, `CRC And Fletcher Checksums`, `Byte Conversion And Ciphers`, `Code Beautify Minify`, `Base32 58 64 Alphabets`, `Date Time Operations`, `Date Time Formatting`, `MD2 MD4 Digests`, `Delimiters And Base Encodings`, `File Format Inspection`, `File Signatures And Entropy`, `Fuzzy Hashing`, `Geohash And Coordinates`, `MD5 CRC Adler Hashing`, `Image Processing Operations`, `Keccak SHA3`, `Blowfish PRESENT Legacy Ciphers`, `Lorenz Tunny Cipher`, `LZMA Compression`, `Readability And Magic`, `Markup And XPath`, `Audio Metadata Tags`, `IPv6 Network Helpers`, `Number Base And BCD`, `HOTP TOTP`, `Network Packet Decoding`, `PGP Packet Parsing`, `Prime Numbers`, `Public Key Formats`, `Sequences And Lorem`, `Structured CSV JSON XML`, `WebCrypto Symmetric Ciphers`, `TLS JA3 JA4 Fingerprints`, `Twofish Cipher`, `Unit Conversion`, `YAML Parser`, `YARA Rule Matching`, `SDK Platform Providers`, `Decode Path Exploration`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Why does `asBytes()` connect `Byte Conversion And Ciphers` to `Entropy Profile And Find`, `Recipe Bake Engine`, `Byte Rendering Helpers`, `Auto Decode Short Input`, `Image MIME Signatures`, `Alphabet Hints And Caesar`, `Brute Force XOR ROT`, `Detection Scoring And IPv4`, `Embedded Data Detection`, `Artefact And Hash Identification`, `Bech32 Base92 Alphabets`, `AMF And Operation Registry`, `ZIP LZ4 Archives`, `Argon2 Password Hash`, `Arithmetic And Bitwise Ops`, `Ascon AEAD`, `ASN1 Certificate Parsing`, `Operation Types And Avro`, `BSON CBOR MsgPack Formats`, `ELF Plist Binary Inspect`, `BLAKE2 Hashes`, `BLAKE3 Hash`, `Block Cipher Modes`, `Bzip2 Compression`, `Charts And Bitmap Font`, `CRC And Fletcher Checksums`, `Operation Errors And Compare`, `Base32 58 64 Alphabets`, `MD2 MD4 Digests`, `Delimiters And Base Encodings`, `File Format Inspection`, `File Signatures And Entropy`, `Fuzzy Hashing`, `MD5 CRC Adler Hashing`, `Image Processing Operations`, `AES And Key Derivation`, `Keccak SHA3`, `Blowfish PRESENT Legacy Ciphers`, `LZMA Compression`, `Audio Metadata Tags`, `HAS160 And More Hashes`, `Number Base And BCD`, `HOTP TOTP`, `Network Packet Decoding`, `PGP Packet Parsing`, `Public Key Formats`, `Sequences And Lorem`, `WebCrypto Symmetric Ciphers`, `TLS JA3 JA4 Fingerprints`, `Whirlpool Hash`, `YARA Rule Matching`, `Chart Tests`, `Image Tests`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `Operation` connect `AMF And Operation Registry` to `Detection Scoring And IPv4`, `Bech32 Base92 Alphabets`, `ZIP LZ4 Archives`, `Argon2 Password Hash`, `Arithmetic And Bitwise Ops`, `Ascon AEAD`, `ASN1 Certificate Parsing`, `Operation Types And Avro`, `BSON CBOR MsgPack Formats`, `ELF Plist Binary Inspect`, `BLAKE2 Hashes`, `BLAKE3 Hash`, `Block Cipher Modes`, `Bombe Enigma Solver`, `Bzip2 Compression`, `Casing And String Escapes`, `Charts And Bitmap Font`, `CRC And Fletcher Checksums`, `Byte Conversion And Ciphers`, `Code Beautify Minify`, `Operation Errors And Compare`, `Base32 58 64 Alphabets`, `Date Time Operations`, `Date Time Formatting`, `MD2 MD4 Digests`, `Delimiters And Base Encodings`, `File Format Inspection`, `File Signatures And Entropy`, `Fuzzy Hashing`, `Geohash And Coordinates`, `MD5 CRC Adler Hashing`, `Image Processing Operations`, `AES And Key Derivation`, `Keccak SHA3`, `Blowfish PRESENT Legacy Ciphers`, `Lorenz Tunny Cipher`, `LZMA Compression`, `Readability And Magic`, `Markup And XPath`, `Audio Metadata Tags`, `HAS160 And More Hashes`, `IPv6 Network Helpers`, `Number Base And BCD`, `HOTP TOTP`, `Network Packet Decoding`, `PGP Packet Parsing`, `Prime Numbers`, `Public Key Formats`, `Sequences And Lorem`, `Structured CSV JSON XML`, `WebCrypto Symmetric Ciphers`, `TLS JA3 JA4 Fingerprints`, `Twofish Cipher`, `Unit Conversion`, `Whirlpool Hash`, `YAML Parser`, `YARA Rule Matching`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `Lychee config for a Release Please PR whose new tag has not been published.`, `Props`, `operations` to the rest of the system?**
  _538 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `SDK Release And Pages History` be split into smaller, more focused modules?**
  _Cohesion score 0.07789678675754626 - nodes in this community are weakly interconnected._
- **Should `Main Branch Merge History` be split into smaller, more focused modules?**
  _Cohesion score 0.05707762557077625 - nodes in this community are weakly interconnected._
- **Should `Developer Portal Docs History` be split into smaller, more focused modules?**
  _Cohesion score 0.04596273291925466 - nodes in this community are weakly interconnected._