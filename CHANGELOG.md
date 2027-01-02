# Changelog

## [0.36.1](https://github.com/opusline/opusline/compare/v0.36.0...v0.36.1) (2027-01-02)


### Bug Fixes

* **api:** stop double-deducting booked transfers ([#741](https://github.com/opusline/opusline/issues/741)) ([d379c83](https://github.com/opusline/opusline/commit/d379c83399412c50811e40e20d02d3878fab87b1))

## [0.36.0](https://github.com/opusline/opusline/compare/v0.35.1...v0.36.0) (2026-11-13)


### Features

* **api:** add read-only token abilities ([#712](https://github.com/opusline/opusline/issues/712)) ([240ff70](https://github.com/opusline/opusline/commit/240ff704bf6242cf5ea40e83485e01ccd1c94a48))

## [0.35.1](https://github.com/opusline/opusline/compare/v0.35.0...v0.35.1) (2026-11-12)


### Bug Fixes

* **web:** use 2026 3310-CA3 box codes ([#708](https://github.com/opusline/opusline/issues/708)) ([480c176](https://github.com/opusline/opusline/commit/480c176b81a45ca7b41d3a553ed6fcc42f5b0336))

## [0.35.0](https://github.com/opusline/opusline/compare/v0.34.0...v0.35.0) (2026-10-21)


### Features

* **web:** connect several bank accounts ([#690](https://github.com/opusline/opusline/issues/690)) ([c6d48eb](https://github.com/opusline/opusline/commit/c6d48ebfb8f35daea43e27315a1d67ff990423e0))
* **web:** delete invoices recorded elsewhere ([#693](https://github.com/opusline/opusline/issues/693)) ([9aee968](https://github.com/opusline/opusline/commit/9aee968c1405d017ac33e2c5ecc2929df7fe00ae))
* **web:** undo a wrong internal-transfer pairing ([#692](https://github.com/opusline/opusline/issues/692)) ([689c706](https://github.com/opusline/opusline/commit/689c706c082e283d730f92a931b0f0aa40cbfe8b))

## [0.34.0](https://github.com/opusline/opusline/compare/v0.33.5...v0.34.0) (2026-10-18)


### Features

* **api:** add a service catalogue for invoices and quotes ([#533](https://github.com/opusline/opusline/issues/533)) ([fe5fd3d](https://github.com/opusline/opusline/commit/fe5fd3d774006f17459f655f2cfa09f9547544ad))
* **api:** add invoicing settings for new documents ([#530](https://github.com/opusline/opusline/issues/530)) ([eb4fb7f](https://github.com/opusline/opusline/commit/eb4fb7fb381f23dd304f536b8f1250df8395d20b))
* **api:** add the net amount to every invoice ([4d5f19c](https://github.com/opusline/opusline/commit/4d5f19cfe9be0a01541c0dd3531885fc4b688942))
* **api:** automatic payment reminders ([#586](https://github.com/opusline/opusline/issues/586)) ([e773747](https://github.com/opusline/opusline/commit/e7737472b8434b190069cfe863a9997664fb7667))
* **api:** client e-mail engine with templates ([#582](https://github.com/opusline/opusline/issues/582)) ([bf7bafc](https://github.com/opusline/opusline/commit/bf7bafc9dab5ae2434eb41287cbd2078624290a1))
* **api:** company logo, IBAN and RCS in settings ([#529](https://github.com/opusline/opusline/issues/529)) ([dee166d](https://github.com/opusline/opusline/commit/dee166d8cb19ba8601eb47fa5c7de045997a6a08))
* **api:** connect an account's super pdp application ([#573](https://github.com/opusline/opusline/issues/573)) ([06a81b8](https://github.com/opusline/opusline/commit/06a81b8871f9384e4acf229c6d046b5ce4d6f65a))
* **api:** draft reports with claude in the app ([#642](https://github.com/opusline/opusline/issues/642)) ([e3b8269](https://github.com/opusline/opusline/commit/e3b826948509c5ad6eb622e1ab1b29a40cd5b2c8))
* **api:** invoice lines and Opusline drafts ([#534](https://github.com/opusline/opusline/issues/534)) ([0729af1](https://github.com/opusline/opusline/commit/0729af12f3ee226b5bebf09c5e9a8400434036c8))
* **api:** issue credit notes on invoices ([#598](https://github.com/opusline/opusline/issues/598)) ([03fe063](https://github.com/opusline/opusline/commit/03fe0638b6a6aeb31f24479deb8eb79bdd348d59))
* **api:** issue invoices with their legal number ([#535](https://github.com/opusline/opusline/issues/535)) ([4e1c4f9](https://github.com/opusline/opusline/commit/4e1c4f9346f1ddaf8f13e05b612236ff12615a66))
* **api:** list the worked periods not invoiced yet ([4d5f19c](https://github.com/opusline/opusline/commit/4d5f19cfe9be0a01541c0dd3531885fc4b688942))
* **api:** pay an invoice by its payments ([#597](https://github.com/opusline/opusline/issues/597)) ([4ffe62d](https://github.com/opusline/opusline/commit/4ffe62d316ac9f962481fbd091cc3320b991cae0))
* **api:** personal access tokens for invoices ([#591](https://github.com/opusline/opusline/issues/591)) ([662ca42](https://github.com/opusline/opusline/commit/662ca42d53c79804a7ea75921ad678da2462229c)), closes [#588](https://github.com/opusline/opusline/issues/588)
* **api:** quotes with their own series and sheet ([#577](https://github.com/opusline/opusline/issues/577)) ([c1a65df](https://github.com/opusline/opusline/commit/c1a65df478fa2baedeb0a0652f69ff6d43a7eaf2))
* **api:** read receipts with claude on the account key ([#639](https://github.com/opusline/opusline/issues/639)) ([967def0](https://github.com/opusline/opusline/commit/967def0cfee1fc83becf380883a28899f32bf271))
* **api:** record the supplier invoices the platform received ([#574](https://github.com/opusline/opusline/issues/574)) ([e9efe6e](https://github.com/opusline/opusline/commit/e9efe6e377404fb062a3532b7d7f773533e4438c))
* **api:** relay in-app reports to GitHub ([#631](https://github.com/opusline/opusline/issues/631)) ([d1f7347](https://github.com/opusline/opusline/commit/d1f7347c5247b166ca31d5e8784bd1e16291faa7))
* **api:** render invoices as their printed sheet and PDF ([#537](https://github.com/opusline/opusline/issues/537)) ([29fd1d6](https://github.com/opusline/opusline/commit/29fd1d6eadd934b7127d8cd3f5c798c0610cb6bb))
* **api:** send in-app reports to the relay ([#634](https://github.com/opusline/opusline/issues/634)) ([4c96b08](https://github.com/opusline/opusline/commit/4c96b08c0e58726b9bb53cf487ac9aabda37eee0))
* **api:** settle credit notes by refund or deduction ([#599](https://github.com/opusline/opusline/issues/599)) ([e013bd4](https://github.com/opusline/opusline/commit/e013bd4a2c898af7d4637186b97645fda9d3b770))
* **api:** ship unfinished features behind flags ([#541](https://github.com/opusline/opusline/issues/541)) ([6b15934](https://github.com/opusline/opusline/commit/6b15934e8fd47c9934da532051a277e9e7de7795))
* **api:** turn an accepted quote into invoices ([#580](https://github.com/opusline/opusline/issues/580)) ([4c2733d](https://github.com/opusline/opusline/commit/4c2733d248235b822d5f0ddef08c3b0421124623))
* **web:** credit note editor and panels ([#600](https://github.com/opusline/opusline/issues/600)) ([7635a22](https://github.com/opusline/opusline/commit/7635a2274c84e301ce3590b619b642b4860a1cb7))
* **web:** e-mails page to reword the client templates ([#583](https://github.com/opusline/opusline/issues/583)) ([0894245](https://github.com/opusline/opusline/commit/0894245ef0f1bf57af6aa6b7c11a04fde42d14fd))
* **web:** fill a document from a pasted tagged text ([#595](https://github.com/opusline/opusline/issues/595)) ([a16904f](https://github.com/opusline/opusline/commit/a16904f1bf2b9561f32ff065d25d30b14110698b))
* **web:** give each written invoice its own page ([#539](https://github.com/opusline/opusline/issues/539)) ([d6d749c](https://github.com/opusline/opusline/commit/d6d749cc269451fa41cef087fadb713c151c4cb7))
* **web:** give invoicing its own section ([#532](https://github.com/opusline/opusline/issues/532)) ([f9ed457](https://github.com/opusline/opusline/commit/f9ed4573616782f4e9c1b694292dc82e8e42c0ca))
* **web:** let the invoices list follow the mode ([#540](https://github.com/opusline/opusline/issues/540)) ([c2f373d](https://github.com/opusline/opusline/commit/c2f373d930b07b27301fcff943637eeffeef07dc))
* **web:** mark invoices as a beta in the sidebar ([#640](https://github.com/opusline/opusline/issues/640)) ([e47f000](https://github.com/opusline/opusline/commit/e47f000b4d68e7bf69aaac19ccbfa825b5cad7f0))
* **web:** pick who reads each receipt ([#641](https://github.com/opusline/opusline/issues/641)) ([219e824](https://github.com/opusline/opusline/commit/219e824399562664fe42339a8448137c007d3159))
* **web:** quote screens behind the invoicing beta ([#579](https://github.com/opusline/opusline/issues/579)) ([19ca3ab](https://github.com/opusline/opusline/commit/19ca3ab87c42c78626cb2d421bd5ff7496ac72c6))
* **web:** quotes issued in another tool ([#581](https://github.com/opusline/opusline/issues/581)) ([8e2f02b](https://github.com/opusline/opusline/commit/8e2f02b21ca76445b845c244870edcca92e000bd))
* **web:** report a bug or an idea from any screen ([#635](https://github.com/opusline/opusline/issues/635)) ([ce2c889](https://github.com/opusline/opusline/commit/ce2c8894d2630db0751cb489021cb128da21b178))
* **web:** send page for invoices and quotes ([#585](https://github.com/opusline/opusline/issues/585)) ([2016b78](https://github.com/opusline/opusline/commit/2016b78adb16e0d9d3ed445d2b0b86a6ee9da108))
* **web:** write invoices in a live editor ([#538](https://github.com/opusline/opusline/issues/538)) ([fa65ead](https://github.com/opusline/opusline/commit/fa65eada0d1d0c310fe306b414034979faf9df6c))


### Bug Fixes

* **api:** deposits, reminder balances and flag-off jobs ([#610](https://github.com/opusline/opusline/issues/610)) ([1bfd2f8](https://github.com/opusline/opusline/commit/1bfd2f8db8505844139adb8e9246ee93f8995f92))
* **api:** invoicing balances, races and mail limit ([#602](https://github.com/opusline/opusline/issues/602)) ([ba39743](https://github.com/opusline/opusline/commit/ba3974367b0004f145cc9d9c58e965a9e0a4ab0a))
* **api:** keep a deduction's payment in place ([#611](https://github.com/opusline/opusline/issues/611)) ([a6fbc01](https://github.com/opusline/opusline/commit/a6fbc012a19e3d24a96439e8b923080bb2d8c737))
* **api:** net client revenue of payments and credit notes ([#612](https://github.com/opusline/opusline/issues/612)) ([2602ec6](https://github.com/opusline/opusline/commit/2602ec66f0265e942b334ca5ecc2e5b378b64313))
* **api:** print an issued document in the language asked ([#614](https://github.com/opusline/opusline/issues/614)) ([e89beae](https://github.com/opusline/opusline/commit/e89beaef4c057886ff4c834ed18f79703868201e))
* **api:** stop naming an untitled document by its number ([#628](https://github.com/opusline/opusline/issues/628)) ([1b530e6](https://github.com/opusline/opusline/commit/1b530e6a7f6c5de5aebe3c943dcdbc7e98e3214b))
* **repo:** keep the dev API on the port compose maps ([#609](https://github.com/opusline/opusline/issues/609)) ([7df185d](https://github.com/opusline/opusline/commit/7df185d69129775b9997792a3463ad3c4989fac6))
* **ui:** darken the chip count to pass contrast ([#626](https://github.com/opusline/opusline/issues/626)) ([7979928](https://github.com/opusline/opusline/commit/7979928423eab7c6699b5fbaad8b08549b760fa5))
* **ui:** keep a button-shaped link a link ([#621](https://github.com/opusline/opusline/issues/621)) ([f38d80f](https://github.com/opusline/opusline/commit/f38d80f2c51478208dff14ece816301cca058018))
* **web:** follow APP_PORT in the dev API proxy ([#618](https://github.com/opusline/opusline/issues/618)) ([6c63c96](https://github.com/opusline/opusline/commit/6c63c9695bb9dd21f1c6e1c7360e72e89b1f4d08))
* **web:** keep the devtools off the report button ([#643](https://github.com/opusline/opusline/issues/643)) ([fa9f7ea](https://github.com/opusline/opusline/commit/fa9f7ea9213f9e993846f5b2c8e4c8c80cf86aa1))
* **web:** show a payment's amount in the history ([#620](https://github.com/opusline/opusline/issues/620)) ([5e0f2e0](https://github.com/opusline/opusline/commit/5e0f2e0d9ed381cee81398f8808748bd557c2f5e))
* **web:** shrink the document sheet to fit its column ([#627](https://github.com/opusline/opusline/issues/627)) ([deed0b5](https://github.com/opusline/opusline/commit/deed0b55f4e2112f1d4d7514f8dd07786d1ca9a0))
* **web:** wait for the settled body before previewing ([#619](https://github.com/opusline/opusline/issues/619)) ([7210a88](https://github.com/opusline/opusline/commit/7210a88468044a86b1d8ab5fbc6f3ef7c016d511))
* **web:** word the sync refusal for the settings card ([#575](https://github.com/opusline/opusline/issues/575)) ([2e29568](https://github.com/opusline/opusline/commit/2e295684d924b2c3b9c2bd81de80e840a0c0e97e))


### Performance Improvements

* **api:** spare the invoice ledger its revenue fold ([#603](https://github.com/opusline/opusline/issues/603)) ([7698ebe](https://github.com/opusline/opusline/commit/7698ebea3424d5b49fe82195b329a389b1274e75))

## [0.33.5](https://github.com/opusline/opusline/compare/v0.33.4...v0.33.5) (2026-10-16)


### Bug Fixes

* **api:** restore shine bank sync ([#554](https://github.com/opusline/opusline/issues/554)) ([5a42a9e](https://github.com/opusline/opusline/commit/5a42a9e8914366400db227b190e037d9f4d48cff))

## [0.33.4](https://github.com/opusline/opusline/compare/v0.33.3...v0.33.4) (2026-10-15)


### Bug Fixes

* **api:** cache the bank list as scalars ([#552](https://github.com/opusline/opusline/issues/552)) ([b99199e](https://github.com/opusline/opusline/commit/b99199edd3a963dd925b128727ca288d317335bc))

## [0.33.3](https://github.com/opusline/opusline/compare/v0.33.2...v0.33.3) (2026-10-15)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 10 updates ([#543](https://github.com/opusline/opusline/issues/543)) ([4de69ee](https://github.com/opusline/opusline/commit/4de69ee215b8e5dff21524cd2fe52ea48614ab3a))

## [0.33.2](https://github.com/opusline/opusline/compare/v0.33.1...v0.33.2) (2026-10-15)


### Dependencies

* **deps:** bump the npm-minor group with 28 updates ([#544](https://github.com/opusline/opusline/issues/544)) ([57fd206](https://github.com/opusline/opusline/commit/57fd2060393684b9ef5afa498993e18e4a2f04d8))

## [0.33.1](https://github.com/opusline/opusline/compare/v0.33.0...v0.33.1) (2026-10-15)


### Dependencies

* **deps:** bump @sentry/react from 10.75.0 to 11.6.0 ([#545](https://github.com/opusline/opusline/issues/545)) ([f68ed91](https://github.com/opusline/opusline/commit/f68ed91c1c70952b0216f0d6793457841e90747b))

## [0.33.0](https://github.com/opusline/opusline/compare/v0.32.1...v0.33.0) (2026-10-13)


### Features

* **ui:** widen small controls' tap area on touch ([#491](https://github.com/opusline/opusline/issues/491)) ([65d6c44](https://github.com/opusline/opusline/commit/65d6c440580cd569bbf453d9bc2c4ea5ca191207))
* **web:** fit client and mission pages on a phone ([#485](https://github.com/opusline/opusline/issues/485)) ([1b5fbcc](https://github.com/opusline/opusline/commit/1b5fbccbc4e649717484880fd03775d8428a6ee8))
* **web:** fit the app shell on a phone ([#484](https://github.com/opusline/opusline/issues/484)) ([e57d3fe](https://github.com/opusline/opusline/commit/e57d3fee7649dbc63bf111399624cc66b005e4f0))
* **web:** fit the finance screens on a phone ([#486](https://github.com/opusline/opusline/issues/486)) ([49f5b90](https://github.com/opusline/opusline/commit/49f5b90331bab59e42a6567854a23bb460e68b02))
* **web:** fit the invoice list on a phone ([#487](https://github.com/opusline/opusline/issues/487)) ([b5ff142](https://github.com/opusline/opusline/commit/b5ff1429508284cec45ff66060fba7d0e53843f7))
* **web:** fit the settings on a phone ([#488](https://github.com/opusline/opusline/issues/488)) ([65d568c](https://github.com/opusline/opusline/commit/65d568cc784cc9424f601fcb2ebdd5a63ea95589))
* **web:** fit the week grid and CRA on a phone ([#489](https://github.com/opusline/opusline/issues/489)) ([7489ef3](https://github.com/opusline/opusline/commit/7489ef306d425ea0b12560a61b6eaf5727165c3b))


### Bug Fixes

* **ui:** keep dialogs within a phone screen ([#493](https://github.com/opusline/opusline/issues/493)) ([3ed97cb](https://github.com/opusline/opusline/commit/3ed97cbfbb364d32d281bafed378bcbea62d9f22))
* **ui:** stop fields zooming the page on a phone ([#492](https://github.com/opusline/opusline/issues/492)) ([77c6c84](https://github.com/opusline/opusline/commit/77c6c845db64ce8caa4fa4d7adc7bb69859b0df1))
* **web:** fit subscriptions on a phone ([#494](https://github.com/opusline/opusline/issues/494)) ([294162e](https://github.com/opusline/opusline/commit/294162e5d803255c907c772ccd914f3964c0ce8c))
* **web:** fit the annual return sheet on a phone ([#495](https://github.com/opusline/opusline/issues/495)) ([1d5e599](https://github.com/opusline/opusline/commit/1d5e5995bda49447d75e5d299b0f8ab6ee437c19))
* **web:** wrap the manual key toggle on a phone ([#496](https://github.com/opusline/opusline/issues/496)) ([a7bab96](https://github.com/opusline/opusline/commit/a7bab965dc27dc0d64a942d4ff6241a5d1a3f98e))

## [0.32.1](https://github.com/opusline/opusline/compare/v0.32.0...v0.32.1) (2026-10-11)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 4 updates ([#471](https://github.com/opusline/opusline/issues/471)) ([7a0309b](https://github.com/opusline/opusline/commit/7a0309b79a50f5c822cb384f03f14a5527694835))

## [0.32.0](https://github.com/opusline/opusline/compare/v0.31.0...v0.32.0) (2026-10-06)


### Features

* **api:** email deadline reminders ([#463](https://github.com/opusline/opusline/issues/463)) ([ca2e48c](https://github.com/opusline/opusline/commit/ca2e48ca440aeb5ec813f9db1b06d849696fa30b))
* **api:** email security alerts ([#462](https://github.com/opusline/opusline/issues/462)) ([70652f6](https://github.com/opusline/opusline/commit/70652f6583bddda0856b2ffd264667c6cc3d790f))
* **api:** reset a forgotten password by email ([#465](https://github.com/opusline/opusline/issues/465)) ([6146432](https://github.com/opusline/opusline/commit/6146432c80eb0aa1d24f31da467882ae324746e6))
* **api:** store email notification preferences ([#461](https://github.com/opusline/opusline/issues/461)) ([a7c27de](https://github.com/opusline/opusline/commit/a7c27de78ee5052bd6cb6b7645fe97838738da8f))
* **web:** add the forgotten password pages ([#466](https://github.com/opusline/opusline/issues/466)) ([c38d64e](https://github.com/opusline/opusline/commit/c38d64edfa1bc64caacc7814164ca3f99f9e5b16))
* **web:** add the notifications settings tab ([#464](https://github.com/opusline/opusline/issues/464)) ([2ef5b78](https://github.com/opusline/opusline/commit/2ef5b78d262840fa49c26d6fa2fc693d1cd7dc66))
* **web:** send a test email from the settings ([#469](https://github.com/opusline/opusline/issues/469)) ([f27d615](https://github.com/opusline/opusline/commit/f27d615106ff62873dc54542b2b1a1d3a8d5dba2))

## [0.31.0](https://github.com/opusline/opusline/compare/v0.30.5...v0.31.0) (2026-10-06)


### Features

* **web:** change the sign-in email in settings ([#459](https://github.com/opusline/opusline/issues/459)) ([1b67e09](https://github.com/opusline/opusline/commit/1b67e09b83999412dc1c255488856f072e94799b))

## [0.30.5](https://github.com/opusline/opusline/compare/v0.30.4...v0.30.5) (2026-10-06)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 2 updates ([#446](https://github.com/opusline/opusline/issues/446)) ([13bdafd](https://github.com/opusline/opusline/commit/13bdafd5067f00469a26ae4e15f69c733dc0041a))
* **deps:** bump the npm-minor group with 8 updates ([#448](https://github.com/opusline/opusline/issues/448)) ([2ca2f26](https://github.com/opusline/opusline/commit/2ca2f269e94c6adaecede7366777e51a85b5f313))

## [0.30.4](https://github.com/opusline/opusline/compare/v0.30.3...v0.30.4) (2026-10-06)


### Dependencies

* **deps:** patch audited transitive packages ([#454](https://github.com/opusline/opusline/issues/454)) ([d4dd507](https://github.com/opusline/opusline/commit/d4dd507a30fe2936bffe2dbf86304d111b79603e))

## [0.30.3](https://github.com/opusline/opusline/compare/v0.30.2...v0.30.3) (2026-09-22)


### Dependencies

* **deps:** bump the npm-minor group with 2 updates ([#444](https://github.com/opusline/opusline/issues/444)) ([59f2aa6](https://github.com/opusline/opusline/commit/59f2aa6a96c0dd61fac6639e2a69f5b41e6b1dfe))

## [0.30.2](https://github.com/opusline/opusline/compare/v0.30.1...v0.30.2) (2026-09-22)


### Dependencies

* **deps:** bump the npm-minor group with 18 updates ([#438](https://github.com/opusline/opusline/issues/438)) ([28762b2](https://github.com/opusline/opusline/commit/28762b2938d7b47c50c960adde9accc4d7c2059e))

## [0.30.1](https://github.com/opusline/opusline/compare/v0.30.0...v0.30.1) (2026-09-22)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 11 updates ([#436](https://github.com/opusline/opusline/issues/436)) ([63ff7fe](https://github.com/opusline/opusline/commit/63ff7fe947de9c146b808d70eacd3051fedea0c6))

## [0.30.0](https://github.com/opusline/opusline/compare/v0.29.1...v0.30.0) (2026-09-18)


### Features

* **repo:** sync the bank through enable banking ([#433](https://github.com/opusline/opusline/issues/433)) ([1339791](https://github.com/opusline/opusline/commit/13397917961cbc7bcf8bcde6aa961f0beabbcd66))

## [0.29.1](https://github.com/opusline/opusline/compare/v0.29.0...v0.29.1) (2026-09-18)


### Bug Fixes

* **repo:** accept a zero reference tax income ([#431](https://github.com/opusline/opusline/issues/431)) ([cf27eb4](https://github.com/opusline/opusline/commit/cf27eb4a3ab9c08160cbd9042edbbf1fc3b0c42d))

## [0.29.0](https://github.com/opusline/opusline/compare/v0.28.4...v0.29.0) (2026-09-18)


### Features

* **repo:** add the avis d'imposition settings ([#422](https://github.com/opusline/opusline/issues/422)) ([85c8e74](https://github.com/opusline/opusline/commit/85c8e74a581e8750b168e7dd4baac312ee320e05))
* **repo:** say when the versement libératoire ends ([#423](https://github.com/opusline/opusline/issues/423)) ([df6c94b](https://github.com/opusline/opusline/commit/df6c94bf5abe24da5579b6b19272c8df44b2ca66))
* **repo:** set aside the income tax without the vl ([#424](https://github.com/opusline/opusline/issues/424)) ([dd2925a](https://github.com/opusline/opusline/commit/dd2925a6d84d83100ab31fdaaa42d8387b2703bb))

## [0.28.4](https://github.com/opusline/opusline/compare/v0.28.3...v0.28.4) (2026-09-18)


### Bug Fixes

* **api:** keep the typed balance as the anchor ([#421](https://github.com/opusline/opusline/issues/421)) ([5fad956](https://github.com/opusline/opusline/commit/5fad95660553e3aafa3510f913c39895d66f261c))
* **web:** fit the receipts strip in its column ([#420](https://github.com/opusline/opusline/issues/420)) ([31d2729](https://github.com/opusline/opusline/commit/31d2729e9bde28450d98449c25116863a026468e))
* **web:** honor the abort signal before uploading ([#418](https://github.com/opusline/opusline/issues/418)) ([76f7673](https://github.com/opusline/opusline/commit/76f76735262f176539c5f38c103fb2cbc07254ba))
* **web:** rework the two-factor code screen ([#419](https://github.com/opusline/opusline/issues/419)) ([33c19c0](https://github.com/opusline/opusline/commit/33c19c0b687bee4a11f1a96e59030ee95fb997e1))

## [0.28.3](https://github.com/opusline/opusline/compare/v0.28.2...v0.28.3) (2026-09-16)


### Bug Fixes

* **web:** offer remember browser before the code field ([#395](https://github.com/opusline/opusline/issues/395)) ([f19fbdd](https://github.com/opusline/opusline/commit/f19fbdd06a6ef092f79f8c704e5aa5994a3287d8))

## [0.28.2](https://github.com/opusline/opusline/compare/v0.28.1...v0.28.2) (2026-09-16)


### Dependencies

* **deps:** bump the npm-minor group with 14 updates ([#389](https://github.com/opusline/opusline/issues/389)) ([c739598](https://github.com/opusline/opusline/commit/c739598ae419bda7b80ae7d815386a825ec24607))

## [0.28.1](https://github.com/opusline/opusline/compare/v0.28.0...v0.28.1) (2026-09-16)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 7 updates ([#386](https://github.com/opusline/opusline/issues/386)) ([850cc6c](https://github.com/opusline/opusline/commit/850cc6c0a6e4418fe8cafa8b6bc48b43181bca92))

## [0.28.0](https://github.com/opusline/opusline/compare/v0.27.0...v0.28.0) (2026-09-14)


### Features

* **api:** add expense journal endpoints ([#274](https://github.com/opusline/opusline/issues/274)) ([1be3ed8](https://github.com/opusline/opusline/commit/1be3ed8f9fe5d2c343ffb5f7e70febd6da2ad824))
* **api:** attach a receipt to each expense ([#275](https://github.com/opusline/opusline/issues/275)) ([59a6e85](https://github.com/opusline/opusline/commit/59a6e85158020c4d1be5b24c3de5a7dde5634abf))
* **api:** carry every unpaid return in the provisions ([#374](https://github.com/opusline/opusline/issues/374)) ([6828ee0](https://github.com/opusline/opusline/commit/6828ee0e117dd9cd607020b0d64975e90e0b236b))
* **api:** fill the CA3 cases month by month ([#340](https://github.com/opusline/opusline/issues/340)) ([b39839c](https://github.com/opusline/opusline/commit/b39839cb56a82c55583bdef2bef48eba776756f7))
* **api:** mark declarations filed and paid ([#349](https://github.com/opusline/opusline/issues/349)) ([61ffede](https://github.com/opusline/opusline/commit/61ffede9c25a4c38e7e3cb89713243c618088815))
* **api:** net deductions into the tva provision ([#350](https://github.com/opusline/opusline/issues/350)) ([0498c5a](https://github.com/opusline/opusline/commit/0498c5a5d8ff045c239fb08cdaab60dd9c9d0ac0))
* **api:** prepare the year's two annual returns ([#360](https://github.com/opusline/opusline/issues/360)) ([308149d](https://github.com/opusline/opusline/commit/308149d0b146d34a41b943ebc13465713e9a7462))
* **api:** read the expense off a PDF receipt ([#361](https://github.com/opusline/opusline/issues/361)) ([842af63](https://github.com/opusline/opusline/commit/842af6326e85f293014aed1d2ee5133ddf53ea6e))
* **api:** settle the URSSAF month line by line ([#346](https://github.com/opusline/opusline/issues/346)) ([e33ea51](https://github.com/opusline/opusline/commit/e33ea510b96dff3a66ae33a904e9cc51f7442b7f))
* **api:** tie expenses to the debits that paid them ([#359](https://github.com/opusline/opusline/issues/359)) ([f9f5136](https://github.com/opusline/opusline/commit/f9f5136ab812d1ec0c05ea0ce916211dea33bc35))
* **api:** track subscriptions and their prices ([#351](https://github.com/opusline/opusline/issues/351)) ([1575263](https://github.com/opusline/opusline/commit/1575263f11af9ac4eaaa4426b38b1b1513570624))
* **api:** track where each expense's TVA stands ([#339](https://github.com/opusline/opusline/issues/339)) ([ce4b7e4](https://github.com/opusline/opusline/commit/ce4b7e4c8a28251d924f7e18d4040317008f9a07))
* **api:** write subscription debits into the journal ([#353](https://github.com/opusline/opusline/issues/353)) ([901daa8](https://github.com/opusline/opusline/commit/901daa8096e79981966e8542f2eb175a6793136f))
* **ui:** add a toast primitive and mount it ([#364](https://github.com/opusline/opusline/issues/364)) ([50e1e73](https://github.com/opusline/opusline/commit/50e1e739b9301f173a1da68b9bbea2ec557ff9be))
* **ui:** add dropzone, period navigator, meter, sparkline ([#363](https://github.com/opusline/opusline/issues/363)) ([dd62dc2](https://github.com/opusline/opusline/commit/dd62dc26114683a637556471c9c026d4e292b29e))
* **ui:** add the attention and info tones ([#362](https://github.com/opusline/opusline/issues/362)) ([7b8f3c9](https://github.com/opusline/opusline/commit/7b8f3c949bd509c8452dd5d774024d885758260f))
* **web:** add the annual returns to declarations ([#371](https://github.com/opusline/opusline/issues/371)) ([1d56db9](https://github.com/opusline/opusline/commit/1d56db9d066d4aa7c9449fb004358978da7a911c))
* **web:** add the expense journal statuses ([#367](https://github.com/opusline/opusline/issues/367)) ([3243842](https://github.com/opusline/opusline/commit/3243842bcc7ad819e38d4ba66b67354b018f7c57))
* **web:** add the expense sheet ([#366](https://github.com/opusline/opusline/issues/366)) ([4c12c89](https://github.com/opusline/opusline/commit/4c12c8953015611dd1fdf3522db09fbd7799d975))
* **web:** add the expenses journal page ([#365](https://github.com/opusline/opusline/issues/365)) ([e4f4985](https://github.com/opusline/opusline/commit/e4f49856405e6813a3511a019b4d79fbc5b87e8e))
* **web:** add the subscriptions tab ([#369](https://github.com/opusline/opusline/issues/369)) ([35cc843](https://github.com/opusline/opusline/commit/35cc84304a9f58c4d014e869c70b1d0e57f9c05d))
* **web:** read the receipt into the expense sheet ([#372](https://github.com/opusline/opusline/issues/372)) ([a44e62c](https://github.com/opusline/opusline/commit/a44e62c409960c6249d338303a2979e18811cd91))
* **web:** rework declarations month by month ([#368](https://github.com/opusline/opusline/issues/368)) ([c5efcb7](https://github.com/opusline/opusline/commit/c5efcb72b6a7311823039083f48a170a0525981d))
* **web:** surface debits on the subscriptions tab ([#370](https://github.com/opusline/opusline/issues/370)) ([7543a91](https://github.com/opusline/opusline/commit/7543a916fe3e87f95a67dcf29c6f219e6adf591e))


### Bug Fixes

* **repo:** close the 2026-09-14 audit findings ([#382](https://github.com/opusline/opusline/issues/382)) ([f7178fd](https://github.com/opusline/opusline/commit/f7178fd23dbd233c6ba888ea16e2cd651e912bb2))
* **repo:** close the 2026-09-14 security audit ([#384](https://github.com/opusline/opusline/issues/384)) ([5156057](https://github.com/opusline/opusline/commit/5156057fbeaeee011ce74c1e0520425db9cdcb00))
* **repo:** close the telescope audit findings ([#385](https://github.com/opusline/opusline/issues/385)) ([439c0be](https://github.com/opusline/opusline/commit/439c0be774e6e37affb5392228284323bf742fa0))

## [0.27.0](https://github.com/opusline/opusline/compare/v0.26.0...v0.27.0) (2026-09-12)


### Features

* **web:** send a test error to sentry from /health ([#357](https://github.com/opusline/opusline/issues/357)) ([0d0f69e](https://github.com/opusline/opusline/commit/0d0f69eedbe092fd1f112b3ea3246cf789fba64b))

## [0.26.0](https://github.com/opusline/opusline/compare/v0.25.0...v0.26.0) (2026-09-12)


### Features

* **repo:** report errors and traces to sentry ([#352](https://github.com/opusline/opusline/issues/352)) ([475f70c](https://github.com/opusline/opusline/commit/475f70c0baaefe5d0f429a88854043c2855af1ff))

## [0.25.0](https://github.com/opusline/opusline/compare/v0.24.0...v0.25.0) (2026-09-11)


### Features

* **repo:** back up and restore an instance with one command ([#335](https://github.com/opusline/opusline/issues/335)) ([54b3185](https://github.com/opusline/opusline/commit/54b318542581fb45223f08c3ca709a77bcc10c92))
* **web:** lock the app when you step away ([#336](https://github.com/opusline/opusline/issues/336)) ([c1efcb7](https://github.com/opusline/opusline/commit/c1efcb7a72c135e1633cc2b80fd54f7e1700b1a6))


### Bug Fixes

* **web:** pick every date from a calendar ([#338](https://github.com/opusline/opusline/issues/338)) ([fbe6f48](https://github.com/opusline/opusline/commit/fbe6f48686dcd4f08873eb7a9031ee192c43f44a))

## [0.24.0](https://github.com/opusline/opusline/compare/v0.23.1...v0.24.0) (2026-09-11)


### Features

* **web:** show how far an uploaded file has got ([#333](https://github.com/opusline/opusline/issues/333)) ([6bb93cd](https://github.com/opusline/opusline/commit/6bb93cd6572849891fff43327dbb5e17395bf504))


### Bug Fixes

* **api:** let the date an invoice bears be corrected ([#331](https://github.com/opusline/opusline/issues/331)) ([415e8aa](https://github.com/opusline/opusline/commit/415e8aa4f38146b5a035d6c9a43bf5197912d8a0))
* **api:** price a carried URSSAF period at its own rate ([#334](https://github.com/opusline/opusline/issues/334)) ([1b7a32d](https://github.com/opusline/opusline/commit/1b7a32d46cbc3a337c02ee35ff5a3c403ef0f804))

## [0.23.1](https://github.com/opusline/opusline/compare/v0.23.0...v0.23.1) (2026-09-11)


### Bug Fixes

* **repo:** drop the duplicate security link ([#321](https://github.com/opusline/opusline/issues/321)) ([0ab0c39](https://github.com/opusline/opusline/commit/0ab0c393bd17aaf1ea890e99e1721fce6c5b8d40))
* **web:** size the invoice panel's buttons like the rest ([#329](https://github.com/opusline/opusline/issues/329)) ([82a221a](https://github.com/opusline/opusline/commit/82a221ace51f1cbef262d78848b8e66f57c1e525))

## [0.23.0](https://github.com/opusline/opusline/compare/v0.22.0...v0.23.0) (2026-09-11)


### Features

* **api:** retire the work an account stopped touching ([#320](https://github.com/opusline/opusline/issues/320)) ([c834eed](https://github.com/opusline/opusline/commit/c834eedc2fdea7850e3c5ebcd5fd6e0e47ca05a8))
* **web:** list a mission's CRA months on its page ([#314](https://github.com/opusline/opusline/issues/314)) ([2a4d9c7](https://github.com/opusline/opusline/commit/2a4d9c7ae6da43bad8250aac185e218d373fa342))
* **web:** space the French identifiers as they are written ([#319](https://github.com/opusline/opusline/issues/319)) ([f07f292](https://github.com/opusline/opusline/commit/f07f2927f95779037e89d3804c6ad567e8c4e208))


### Bug Fixes

* **api:** count a worked day as a whole day ([#318](https://github.com/opusline/opusline/issues/318)) ([01346c8](https://github.com/opusline/opusline/commit/01346c8610ddee55e74d36aa13ceb46a95e37d89))
* **web:** open the CRA on a month instead of a blank panel ([#313](https://github.com/opusline/opusline/issues/313)) ([4fa8a8a](https://github.com/opusline/opusline/commit/4fa8a8ae04dbf665af96134b7dbcb151935a5f10))
* **web:** start a client on the account's payment terms ([#311](https://github.com/opusline/opusline/issues/311)) ([d457ddf](https://github.com/opusline/opusline/commit/d457ddf0d463b753136bf2c6ecf48b3e16244b8a))


### Performance Improvements

* **web:** apply writes to the screen before the server answers ([#316](https://github.com/opusline/opusline/issues/316)) ([6679208](https://github.com/opusline/opusline/commit/667920891ca445df45d2bdb3c1aca4c467c791dc))

## [0.22.0](https://github.com/opusline/opusline/compare/v0.21.2...v0.22.0) (2026-09-10)


### Features

* **repo:** correct invoice send and payment dates ([#295](https://github.com/opusline/opusline/issues/295)) ([100d895](https://github.com/opusline/opusline/commit/100d895363a272811b084a389ba64bd50059a0b8))
* **repo:** file the invoice document on the invoice ([#297](https://github.com/opusline/opusline/issues/297)) ([9fd9d38](https://github.com/opusline/opusline/commit/9fd9d38683d8404ce170b25f34523f0b25e1941b))


### Bug Fixes

* **ui:** make loading skeletons read on both themes ([#290](https://github.com/opusline/opusline/issues/290)) ([7a4e2dd](https://github.com/opusline/opusline/commit/7a4e2dd5f34321f371308ceb23d3826297bae516))

## [0.21.2](https://github.com/opusline/opusline/compare/v0.21.1...v0.21.2) (2026-09-10)


### Dependencies

* **deps:** bump the composer-minor group in /apps/api with 15 updates ([#277](https://github.com/opusline/opusline/issues/277)) ([9737def](https://github.com/opusline/opusline/commit/9737defdb54b173d4f7ea177390f01f34e694367))

## [0.21.1](https://github.com/opusline/opusline/compare/v0.21.0...v0.21.1) (2026-09-10)


### Dependencies

* **deps:** bump the npm-minor group with 4 updates ([#278](https://github.com/opusline/opusline/issues/278)) ([daae504](https://github.com/opusline/opusline/commit/daae504f80b147cee838f61ee503e491f1f79d7a))

## [0.21.0](https://github.com/opusline/opusline/compare/v0.20.4...v0.21.0) (2026-09-09)


### Features

* **api:** add passkeys for sign-in and two-factor ([#266](https://github.com/opusline/opusline/issues/266)) ([df48d6d](https://github.com/opusline/opusline/commit/df48d6d00cbd7088b36586f3c7bb980928d1d9f1))
* **api:** add totp enrolment and password confirmation ([#263](https://github.com/opusline/opusline/issues/263)) ([d0f5c4b](https://github.com/opusline/opusline/commit/d0f5c4b7dbbe24f947df9cf38397dcbbb3cebbee))
* **api:** challenge logins and remember trusted browsers ([#264](https://github.com/opusline/opusline/issues/264)) ([7b9a4a1](https://github.com/opusline/opusline/commit/7b9a4a19088d81a112fac1f836e8878a6e14f344))
* **web:** add passkeys for sign-in and two-factor ([#267](https://github.com/opusline/opusline/issues/267)) ([0b1612d](https://github.com/opusline/opusline/commit/0b1612d09740572b45c10a86797144c8653bd4f8))
* **web:** add two-factor settings and login challenge ([#265](https://github.com/opusline/opusline/issues/265)) ([1f62a76](https://github.com/opusline/opusline/commit/1f62a76a6dc03cf3553f2fc83205686e4be49b4a))

## [0.20.4](https://github.com/opusline/opusline/compare/v0.20.3...v0.20.4) (2026-09-08)


### Dependencies

* **deps:** bump the npm-minor group across 1 directory with 25 updates ([#255](https://github.com/opusline/opusline/issues/255)) ([6223877](https://github.com/opusline/opusline/commit/6223877b30e552cf79aa9b00d754bdd96f7611d1))


### Bug Fixes

* **repo:** read auto-merge state correctly ([#256](https://github.com/opusline/opusline/issues/256)) ([be3a92d](https://github.com/opusline/opusline/commit/be3a92d3a52c61592f956ccc3a45ad91e518e485))

## [0.20.3](https://github.com/opusline/opusline/compare/v0.20.2...v0.20.3) (2026-08-31)


### Bug Fixes

* **web:** polish sidebar logo and empty states ([#238](https://github.com/opusline/opusline/issues/238)) ([0a93400](https://github.com/opusline/opusline/commit/0a93400534d4ec58d55187676b74be36258e8cb8))

## [0.20.2](https://github.com/opusline/opusline/compare/v0.20.1...v0.20.2) (2026-08-29)


### Bug Fixes

* **repo:** harden auth and add security guardrails ([#234](https://github.com/opusline/opusline/issues/234)) ([04d4ab4](https://github.com/opusline/opusline/commit/04d4ab416cff09840020d43b9580a8400aba3471))

## [0.20.1](https://github.com/opusline/opusline/compare/v0.20.0...v0.20.1) (2026-08-29)


### Performance Improvements

* **repo:** implement the full performance audit ([#231](https://github.com/opusline/opusline/issues/231)) ([3cc6ca6](https://github.com/opusline/opusline/commit/3cc6ca6466fac52a2c938a26bc8e14b29e0518c8))

## [0.20.0](https://github.com/opusline/opusline/compare/v0.19.0...v0.20.0) (2026-08-29)


### Features

* **repo:** ship self-hosting and close the audit ([#217](https://github.com/opusline/opusline/issues/217)) ([b9af4db](https://github.com/opusline/opusline/commit/b9af4dbb0bc82435af648b4b5c90e22d7331e8c0))

## [0.19.0](https://github.com/opusline/opusline/compare/v0.18.0...v0.19.0) (2026-08-28)


### Features

* **api:** add declarations API and web cards ([#213](https://github.com/opusline/opusline/issues/213)) ([1574739](https://github.com/opusline/opusline/commit/1574739632b53c919a9a523bdca681d98855bb1a))

## [0.18.0](https://github.com/opusline/opusline/compare/v0.17.0...v0.18.0) (2026-08-28)


### Features

* **web:** add deadline reminders and calendar feed ([#208](https://github.com/opusline/opusline/issues/208)) ([0f39ac1](https://github.com/opusline/opusline/commit/0f39ac1a31ded16b82d1c29dedc792ac20913e9a))

## [0.17.0](https://github.com/opusline/opusline/compare/v0.16.0...v0.17.0) (2026-08-21)


### Features

* **web:** add treasury transfer calculator ([#203](https://github.com/opusline/opusline/issues/203)) ([4831aa6](https://github.com/opusline/opusline/commit/4831aa67b3c350dce97da8e0545f9e5e5430341e))

## [0.16.0](https://github.com/opusline/opusline/compare/v0.15.0...v0.16.0) (2026-08-21)


### Features

* **web:** add documents page with personal pieces ([#200](https://github.com/opusline/opusline/issues/200)) ([fb640a2](https://github.com/opusline/opusline/commit/fb640a2541f2e1a904ae53df1933d6c7dd587779))

## [0.15.0](https://github.com/opusline/opusline/compare/v0.14.0...v0.15.0) (2026-08-21)


### Features

* **api:** add mission forfait budget support ([#197](https://github.com/opusline/opusline/issues/197)) ([137640c](https://github.com/opusline/opusline/commit/137640c9c0c459bab761e50f44e75073f96ff496))
* **ui:** add reusable invoice tabs and drawer actions ([#195](https://github.com/opusline/opusline/issues/195)) ([1a0c6d1](https://github.com/opusline/opusline/commit/1a0c6d180743e06ecf436860f2776818dd04397c))

## [0.14.0](https://github.com/opusline/opusline/compare/v0.13.0...v0.14.0) (2026-08-19)


### Features

* **api:** add monthly workload data and invoicing markers ([#175](https://github.com/opusline/opusline/issues/175)) ([ddee9d2](https://github.com/opusline/opusline/commit/ddee9d22961185dadb431bb4d8e27fa2e53885e7))
* **api:** enable parallel testing and caching for CI tools ([#192](https://github.com/opusline/opusline/issues/192)) ([67271f7](https://github.com/opusline/opusline/commit/67271f716a5390c578fc8f9e79aa1b54b323a1a9))
* **api:** support per-client VAT rates in invoices ([#180](https://github.com/opusline/opusline/issues/180)) ([8115c20](https://github.com/opusline/opusline/commit/8115c2021ee213a6474eb3cfe4577a89f09f81c0))

## [0.13.0](https://github.com/opusline/opusline/compare/v0.12.0...v0.13.0) (2026-08-17)


### Features

* **web:** list a mission's tracked time ([#150](https://github.com/opusline/opusline/issues/150)) ([23b73c5](https://github.com/opusline/opusline/commit/23b73c58545f17e27787e83aaa574db1b3d0ee2c))
* **web:** show client and mission revenue ([#149](https://github.com/opusline/opusline/issues/149)) ([fd5ddb7](https://github.com/opusline/opusline/commit/fd5ddb70001405187520d11bcfad50e798e3d2da))
* **web:** total the week's billable time ([#151](https://github.com/opusline/opusline/issues/151)) ([7c8eb0a](https://github.com/opusline/opusline/commit/7c8eb0a64aa182b199407421fb52fe7c626c8e9b))

## [0.12.0](https://github.com/opusline/opusline/compare/v0.11.0...v0.12.0) (2026-08-16)


### Features

* **api:** add bank account support ([#144](https://github.com/opusline/opusline/issues/144)) ([3f06dfd](https://github.com/opusline/opusline/commit/3f06dfdad1965c6c5817245bf797bb9ee586ab4d))
* **web:** add authenticated revenue dashboard ([#141](https://github.com/opusline/opusline/issues/141)) ([3be8568](https://github.com/opusline/opusline/commit/3be85686b9f2ca5608510e8b5897c6b3aad3c291))

## [0.11.0](https://github.com/opusline/opusline/compare/v0.10.0...v0.11.0) (2026-08-15)


### Features

* **repo:** add release notes ([#132](https://github.com/opusline/opusline/issues/132)) ([9c9f16f](https://github.com/opusline/opusline/commit/9c9f16fb3386add39158a9a56bbbb01bbe25032e))
* **repo:** automate release notes assembly process ([64312fa](https://github.com/opusline/opusline/commit/64312fa7b6e10a086b66b2a7a7458deb0bd55f38))

## [0.10.0](https://github.com/opusline/opusline/compare/v0.9.1...v0.10.0) (2026-08-15)


### Features

* **api:** add English and French locale resolution ([#117](https://github.com/opusline/opusline/issues/117)) ([d223f30](https://github.com/opusline/opusline/commit/d223f30c1b40f1a06d5dda9e444931ed016df58f))
* **api:** localize validation attribute names ([#115](https://github.com/opusline/opusline/issues/115)) ([05887bb](https://github.com/opusline/opusline/commit/05887bb74735406df37cef49ae2e82a8deb11041))
* **api:** localize validation error messages ([#114](https://github.com/opusline/opusline/issues/114)) ([34af8cc](https://github.com/opusline/opusline/commit/34af8cc54277cf1fe7620b8881cd2f6bee6d29bf))
* **web:** add paraglide middleware and i18n support ([#118](https://github.com/opusline/opusline/issues/118)) ([eda0207](https://github.com/opusline/opusline/commit/eda02073de4d8155fd97e98c47a551faa1ea71fe))
* **web:** enforce French literals guard in source ([#129](https://github.com/opusline/opusline/issues/129)) ([754048e](https://github.com/opusline/opusline/commit/754048e336c134a65bc1f22082a97ac20f41730b))
* **web:** localize auth form labels and messages ([#122](https://github.com/opusline/opusline/issues/122)) ([64615a0](https://github.com/opusline/opusline/commit/64615a096495d92b21648162145379ed72233199))
* **web:** localize invoice page and associated messages ([#126](https://github.com/opusline/opusline/issues/126)) ([2f2a2de](https://github.com/opusline/opusline/commit/2f2a2deba1809bc0820f2361ff16bb36e7e58280))
* **web:** localize paraglide message functions ([#125](https://github.com/opusline/opusline/issues/125)) ([c60162c](https://github.com/opusline/opusline/commit/c60162c44670d0cc5f798868d414b88bd120a8d3))
* **web:** localize paraglide message functions ([#127](https://github.com/opusline/opusline/issues/127)) ([78a7a94](https://github.com/opusline/opusline/commit/78a7a94263245e6868a64c8b954b69a6490b3618))
* **web:** localize settings page labels and messages ([#123](https://github.com/opusline/opusline/issues/123)) ([0b0dd28](https://github.com/opusline/opusline/commit/0b0dd285795ce589c5847631abbb5f24422d8256))
* **web:** localize theme and dashboard components ([#128](https://github.com/opusline/opusline/issues/128)) ([714973c](https://github.com/opusline/opusline/commit/714973c07b0227145f0935e361e2547c875350ba))
* **web:** localize week view components ([#124](https://github.com/opusline/opusline/issues/124)) ([46ae181](https://github.com/opusline/opusline/commit/46ae1819e0d860b2f34a9166fa18f60ad59287ae))
* **web:** refactor labels to use message functions ([#120](https://github.com/opusline/opusline/issues/120)) ([b37e63c](https://github.com/opusline/opusline/commit/b37e63c15b5a22602c07a54eb18eca4e8e9d6226))
* **web:** refactor locale handling for dynamic formatting ([#121](https://github.com/opusline/opusline/issues/121)) ([b9b0dfd](https://github.com/opusline/opusline/commit/b9b0dfd7d64d2383dd1fea05992607b91e794b6c))
* **web:** remove unused paraglide message functions ([#130](https://github.com/opusline/opusline/issues/130)) ([1df2230](https://github.com/opusline/opusline/commit/1df2230eb240b7f0618b61dcf6b1827b71c599c3))
* **web:** remove unused routes ([#119](https://github.com/opusline/opusline/issues/119)) ([725e175](https://github.com/opusline/opusline/commit/725e175bf80c9fd67488816f427d501f7e28903c))

## [0.9.1](https://github.com/opusline/opusline/compare/v0.9.0...v0.9.1) (2026-08-14)


### Bug Fixes

* **repo:** address audit findings ([#112](https://github.com/opusline/opusline/issues/112)) ([ea647b8](https://github.com/opusline/opusline/commit/ea647b8ec13c82570abf88aad72e90408c24b131))

## [0.9.0](https://github.com/opusline/opusline/compare/v0.8.0...v0.9.0) (2026-08-14)


### Features

* add multi-currency support ([#106](https://github.com/opusline/opusline/issues/106)) ([a93d5fe](https://github.com/opusline/opusline/commit/a93d5fe77fab16a0c9d7e3c02c73696c5bc6c5b5))

## [0.8.0](https://github.com/opusline/opusline/compare/v0.7.0...v0.8.0) (2026-08-13)


### Features

* **api:** add cra workflow support ([#100](https://github.com/opusline/opusline/issues/100)) ([a482097](https://github.com/opusline/opusline/commit/a482097f000c4e207a3f4d1c8144ec043ef17a62))
* **ui:** update CRA UI ([#102](https://github.com/opusline/opusline/issues/102)) ([d13f22a](https://github.com/opusline/opusline/commit/d13f22a4a9cc0fc53234900500ce769e1c3bd50b))

## [0.7.0](https://github.com/opusline/opusline/compare/v0.6.0...v0.7.0) (2026-08-13)


### Features

* **api:** add invoice management across API ([#95](https://github.com/opusline/opusline/issues/95)) ([e09ed12](https://github.com/opusline/opusline/commit/e09ed12747f1335a6a499035b89645abbb717a05))
* **api:** add invoice persistence and lifecycle routes ([#94](https://github.com/opusline/opusline/issues/94)) ([6585166](https://github.com/opusline/opusline/commit/65851667ff2456b5ab244268c1436ce6460c5169))
* **web:** add invoice functionality ([#96](https://github.com/opusline/opusline/issues/96)) ([3386b00](https://github.com/opusline/opusline/commit/3386b00178ca859a6e77671237fe7356b0e9b0ff))

## [0.6.0](https://github.com/opusline/opusline/compare/v0.5.0...v0.6.0) (2026-08-13)


### Features

* **ui:** add settings, themes, and rate management ([#89](https://github.com/opusline/opusline/issues/89)) ([8df4b16](https://github.com/opusline/opusline/commit/8df4b1615c61ed695f700cc2d8312af55df51c9c))

## [0.5.0](https://github.com/opusline/opusline/compare/v0.4.0...v0.5.0) (2026-08-11)


### Features

* **api:** add persistent timers and lifecycle actions ([#82](https://github.com/opusline/opusline/issues/82)) ([e9d8106](https://github.com/opusline/opusline/commit/e9d81069e66ad636dccbdd1481f2d083795101e5))
* **web:** add live timer tracking and rounding workflows ([#85](https://github.com/opusline/opusline/issues/85)) ([1b9bfec](https://github.com/opusline/opusline/commit/1b9bfeccc4f72e2540121210c28238a74eb2d0a8))

## [0.4.0](https://github.com/opusline/opusline/compare/v0.3.0...v0.4.0) (2026-08-10)


### Features

* **api:** add manual time-entry support ([#63](https://github.com/opusline/opusline/issues/63)) ([aee2e67](https://github.com/opusline/opusline/commit/aee2e67d8dadeeae0f750a5581becadba5dbcdfb))
* **web:** add weekly time-entry interface ([#81](https://github.com/opusline/opusline/issues/81)) ([61d9b90](https://github.com/opusline/opusline/commit/61d9b908311df5c50706ef60b761b20f2cf26704))
* **web:** add weekly time-entry interface ([#81](https://github.com/opusline/opusline/issues/81)) ([b1134a5](https://github.com/opusline/opusline/commit/b1134a5c566b787146f274a74423a78dd86dfa6b))

## [0.3.0](https://github.com/opusline/opusline/compare/v0.2.0...v0.3.0) (2026-08-07)


### Features

* **api:** add clients, missions and documents ([#12](https://github.com/opusline/opusline/issues/12)) ([8e79b0f](https://github.com/opusline/opusline/commit/8e79b0fe1a6c215eacab1d665d3198b7ffb0be9b))
* **api:** localize app with French translations ([#32](https://github.com/opusline/opusline/issues/32)) ([21a4a5c](https://github.com/opusline/opusline/commit/21a4a5c39a76b8274a1702c13d1375f16d11e8b6))
* **ui:** add table, badge, tabs and form primitives ([#33](https://github.com/opusline/opusline/issues/33)) ([e3f9dfe](https://github.com/opusline/opusline/commit/e3f9dfe15e9a020ca77713160548c3bc1fd11e19))
* **web:** add client logo management ([#57](https://github.com/opusline/opusline/issues/57)) ([479afcd](https://github.com/opusline/opusline/commit/479afcdf4b3faa3817b7af4dd22e91f2a2ed1f52))
* **web:** add mission create form ([bc33ef3](https://github.com/opusline/opusline/commit/bc33ef33772fc4c8b99def86d05319aa3138b8fb))
* **web:** add mission detail page ([2ff611e](https://github.com/opusline/opusline/commit/2ff611e10de852c3ed761d9accb9579bf1f76e71))
* **web:** add reusable document tabs and utilities ([#55](https://github.com/opusline/opusline/issues/55)) ([21a0abf](https://github.com/opusline/opusline/commit/21a0abfeaf8720008addeccfd330c64b537e4910))
* **web:** add slug routes and client workflows ([#39](https://github.com/opusline/opusline/issues/39)) ([24ddf1f](https://github.com/opusline/opusline/commit/24ddf1f855a63e9ba534ff91cd616546e40b77dc))
* **web:** add web clients list ([#34](https://github.com/opusline/opusline/issues/34)) ([02ef5d3](https://github.com/opusline/opusline/commit/02ef5d3945636e4e5b04fa30cf553d1113c6e642))
* **web:** create web client ([#38](https://github.com/opusline/opusline/issues/38)) ([7c70355](https://github.com/opusline/opusline/commit/7c70355de7836c068cee403684a8611198f2f50f))
* **web:** enhance billing and mission workflows ([#61](https://github.com/opusline/opusline/issues/61)) ([da8ebb8](https://github.com/opusline/opusline/commit/da8ebb8181be6eee469507fa6af4051f9bd0d5f4))
* **web:** improve client and mission form behavior ([523dc4a](https://github.com/opusline/opusline/commit/523dc4ae3c7a0d59b517ba1a44df94b844b2b4d4))

## [0.2.0](https://github.com/opusline/opusline/compare/v0.1.0...v0.2.0) (2026-08-04)


### Features

* **api:** expose the app version ([#27](https://github.com/opusline/opusline/issues/27)) ([a9612bf](https://github.com/opusline/opusline/commit/a9612bfaeab9c2a8f65ed37dbbc823ac7fa5caeb))

## 0.1.0 (2026-08-04)


### Features

* **api-client:** integrate OpenAPI client and React Query setup ([b1cba04](https://github.com/opusline/opusline/commit/b1cba04640e929c1276b0b1de919aa7502203195))
* **api:** add bootstrap script for improved setup ([5c59e6f](https://github.com/opusline/opusline/commit/5c59e6fd47b870d6eded6efbb9a8f1065d2182ea))
* **api:** add initial setup for api package ([7f87e99](https://github.com/opusline/opusline/commit/7f87e999e515a3cc2e070cc8dfe5a7d1fb9dd1da))
* **api:** add scripts and dependencies for development ([675bcef](https://github.com/opusline/opusline/commit/675bcefacbca1cce3d3b11e9ceaf36d3afd59cbc))
* **api:** configure Laravel Sail for local development ([0ac892b](https://github.com/opusline/opusline/commit/0ac892b72b70b68411034e6458834d3aee160248))
* **api:** integrate Laravel Horizon with configuration and documentation ([91c6232](https://github.com/opusline/opusline/commit/91c62320ccd0312e8b4af17ea6bff9f7b5c7327e))
* **api:** integrate Laravel Octane with FrankenPHP support ([c2cf9a5](https://github.com/opusline/opusline/commit/c2cf9a5d137c032b7c0b2b5ed950068b20306c02))
* **auth:** authentication ([#1](https://github.com/opusline/opusline/issues/1)) ([41d344f](https://github.com/opusline/opusline/commit/41d344fec7eefd5be2534bf4fdf4478959a37f59))
* **repo:** add commitlint for commit message validation ([c079512](https://github.com/opusline/opusline/commit/c0795127bce2fb690b81a5e9ce4b9f1793559903))
* **repo:** add lefthook for pre-commit and pre-push hooks ([e0e1aa6](https://github.com/opusline/opusline/commit/e0e1aa66cfba9df7b9d33a8542bf65e2cdddb2dc))
* **repo:** scaffold monorepo with turbo, next.js, and packages ([e39b814](https://github.com/opusline/opusline/commit/e39b8142989b312e18aeebc66fd53b35328c051c))
* **shadcn:** add comprehensive component usage guidelines ([ec5c19d](https://github.com/opusline/opusline/commit/ec5c19dfb6858989c04a4655d84a0cf14e8e56c7))
* **test:** set up Vitest for unit testing ([ff9bb80](https://github.com/opusline/opusline/commit/ff9bb807a946cb0dc20019551de1a7b5a46a3ecd))
* **turborepo:** add descriptions for build and lint tasks ([c335435](https://github.com/opusline/opusline/commit/c3354358e913660f930591c1a7a3b4bbcbfe3ddd))
* **turborepo:** add detailed configuration references and best practices ([2beaf74](https://github.com/opusline/opusline/commit/2beaf74335e0e6b807c44a5e73a9e6d893e8a81a))
* **ui:** reintroduce ui package with initial setup ([10d7537](https://github.com/opusline/opusline/commit/10d753732f4c660721268d80fd9875c4e763229c))
* **web:** add API health check route and linter rules ([e90dda7](https://github.com/opusline/opusline/commit/e90dda74a27f8290486b6ff75b02eea5fde9186f))
* **web:** add Button component to home route ([1735d0c](https://github.com/opusline/opusline/commit/1735d0c426c3ce6c0730e25e3a591157a36305e1))
* **web:** add tanstack router with generated route tree ([954e465](https://github.com/opusline/opusline/commit/954e46572309b138cd7d1212026bab184fdf88d9))
* **web:** conditionally render devtools based on environment ([949308d](https://github.com/opusline/opusline/commit/949308d62c3625477f3e76e305d0e5f2aa503a10))
* **web:** configure biome for file linting and analysis ([2d02fca](https://github.com/opusline/opusline/commit/2d02fca8f50e713bf03b8245b080fa8a442f79f8))
* **web:** reintroduce auto-generated routeTree file ([8fdc9c0](https://github.com/opusline/opusline/commit/8fdc9c055f8dddbf4e0a97a5d9a1dded46fddd9b))
* **workspace:** adjust esbuild dependency handling ([0df6b2a](https://github.com/opusline/opusline/commit/0df6b2a5639a541a784746a709fe050a0b0c649b))
* **workspace:** update pnpm-workspace with esbuild config ([3e543b0](https://github.com/opusline/opusline/commit/3e543b0159a9652ae11697e7ca03e52c7ab928d9))


### Bug Fixes

* **api:** update composer image to php84 in bootstrap script ([c60a515](https://github.com/opusline/opusline/commit/c60a51580ac583063b2ecc172f1ed867ebe00c18))
