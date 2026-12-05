# Web3 TON Token Observatory

## О проекте / токене

По официальному сайту проекта, WEB3 — утилити-токен экосистемы WEB3 TON DNS Club на блокчейне TON внутри Telegram. Проект описывает применение токена в сервисах доменов, подписках сообщества и покупке NFT TON DNS Club.

Краткое описание по указанным первичным источникам.

Источники (проверены 2026-11-26):

- <https://web3ton.io/>
- <https://t.me/web3tonru>
- <https://tonapi.io/v2/jettons/EQBtcL4JA-PdPiUkB8utHcqdaftmUSTqdL8Z1EeXePLti_nK>

Generated from https://github.com/Freebielife/TON-Observatory-Template.

Run python3 -m scripts.refresh_observatory; python3 build.py; python3 verify.py.
Publish index.html in TON Sites only after independent on-chain verification.
Снимок содержит собранные данные WEB3; полнота и дата каждого раздела указаны в интерфейсе.
Confirmed native TON and canonical USDT swaps are supported. Primary pair is selected at verified discovery. FDV is not circulating market cap. Pool, JVault and TON Raffles checks run daily; unknown sources retain their last verified data. Custom project badges remain independently configured.
Configure your GitHub workflow scheduler before launch.

Foundation version: 2.0.0. Holders show 10, expandable to top 20.
`project.json` is the per-project specification. Contract/pool/precision changes require regenerating from the factory; do not reuse another token's snapshot.
Run `python3 build.py` for an atomic bundle and `build/report.json` size report.
No external fonts, scripts or images are needed to render the saved page. Fresh data checks and manual wallet lookups require network access.
Cloudflare dispatch registration and GitHub repository access remain separate deployment steps. No credentials go into HTML.

## Проверка стейкинга

26.11.2026: официальный сайт упоминает JVault и Tonstakers. Страница WEB3 на JVault: https://jvault.xyz/staking/v2/stake/WEB3 . Исторический ответ API сохранён в docs/jvault-research-2026-11-26.json. Действующий пул WEB3 в Tonstakers не подтверждён. Публикация JVault: https://t.me/JVault_ru/154 .

05.12.2026: версия 2.0.0 использует каталог JVault `/api/v1/staking/pools` с проверкой мастера, адреса позиции и точности 3. В проверенном снимке подтверждено 1 957 342,657 WEB3 в JVault; активных позиций и блокировок самого WEB3 в проверенных каталогах TON Raffles не найдено. TONCO недоступен; нулевое число пулов не утверждается. Текущие числа и даты берутся из снимка, а не из этого README. Изменения выполнены по редакции 12 регламента в [каноническом шаблоне](https://github.com/Freebielife/TON-Observatory-Template/blob/main/docs/TON-observatories-changes.md).

Специальные метки WEB3 не настроены; сохраняются общие метки шаблона.
