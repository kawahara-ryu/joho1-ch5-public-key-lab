/**
 * 共通テスト実戦演習 ＆ LegoSuite 全マシマシ統合モジュール
 * 対象: （5章体験型）公開鍵暗号とデジタル署名
 */
(function initCh5CryptoSuite() {
    if (typeof LegoSuite === 'undefined') return;

    const sound = (typeof LegoSoundEngine !== 'undefined') ? new LegoSoundEngine() : null;
    const APP_ID = 'ch5-crypto';
    const PASSCODE = '南京錠は開けて配りハンコは金庫に隠すニャ';

    let suiteScore = 0;
    const syncStampIfReady = () => {
        if (typeof LegoUI !== 'undefined' && LegoUI.recordStamp) {
            LegoUI.recordStamp(APP_ID, {
                title: '公開鍵暗号とデジタル署名',
                chapter: 5,
                charName: 'ミルキィ店長＆怪盗シャドウ',
                bestScore: Math.max(1800, suiteScore),
                rank: suiteScore >= 2400 ? 'SSS' : 'AAA',
                passcode: PASSCODE
            });
        }
    };

    const suite = LegoSuite.create({
        appId: APP_ID,
        appTitle: '公開鍵暗号とデジタル署名',
        chapter: 5,
        unitTitle: '共通鍵暗号・公開鍵暗号・デジタル署名 ＆ 認証局(CA)',
        charName: '南京錠カフェ・ミルキィ店長',
        mascotSrc: './cafe_cat.png',
        mascotQuote: '暗号化は「受信者の公開鍵」、デジタル署名は「送信者の秘密鍵」！ここを混ぜるなニャ！',
        passcode: PASSCODE,
        sound,
        getScore: () => suiteScore,
        addScore: (pts) => {
            suiteScore += pts;
            if (suiteScore >= 1200) syncStampIfReady();
        },
        onMiss: () => {},
        jobLadder: [
            { minScore: 0, title: '南京錠カフェ見習い' },
            { minScore: 1000, title: '公開鍵バリスタ' },
            { minScore: 2200, title: 'デジタル署名鑑定士' },
            { minScore: 3400, title: '信頼のCA認証マスター' }
        ],
        cramFormulas: [
            { head: '共通鍵の鍵本数', body: 'n人が1対1で暗号通信するとき必要な共通鍵＝ n×(n−1)÷2 本（鍵配送問題あり！）' },
            { head: '公開鍵暗号（盗聴防止）', body: '【受信者の公開鍵】で暗号化 → 【受信者の秘密鍵】で復号！（鍵は2n本で済む）' },
            { head: 'デジタル署名（改ざん＆なりすまし）', body: 'ハッシュ値を【送信者の秘密鍵】で署名 → 【送信者の公開鍵】で復号してハッシュ照合！' },
            { head: '認証局(CA)＆ハイブリッド', body: 'CAが電子証明書で公開鍵の持ち主を保証 ／ HTTPS(TLS)＝共通鍵を公開鍵で安全配送！' }
        ],
        diagnoseMistake: (q) => {
            if (['ア', 'イ', 'ウ', 'エ'].includes(q.label)) {
                return { id: 'key_owner', name: '誰の鍵か（送信者⇔受信者）迷子症', tip: '暗号化＝【受信者の公開鍵】で閉めて【受信者の秘密鍵】で開ける！' };
            }
            if (['オ', 'カ'].includes(q.label)) {
                return { id: 'sig_mix', name: '暗号化⇔デジタル署名あべこべ病', tip: '署名は「本人しか作れないハンコ」なので【送信者の秘密鍵】で押して【送信者の公開鍵】で確認！' };
            }
            return { id: 'ca_hybrid', name: 'CA・ハイブリッド暗号うっかり症', tip: '公開鍵が偽物でない保証＝認証局(CA)の電子証明書！高速＋安全＝ハイブリッド暗号！' };
        },
        problemSets: [
            {
                shortName: '類題1（基本）：共通鍵暗号（鍵本数）vs 公開鍵暗号（誰の鍵？）',
                badge: '暗号方式比較SVG・4つの鍵使い分け表（全7空欄）',
                rescueSteps: [
                    { head: 'STEP 1：共通鍵の弱点', body: '同じ鍵で暗号化＆復号＝超高速だが、鍵自体をどう安全に送るか（<b>鍵配送問題</b>）＆ n人で <code>n(n-1)÷2</code> 本に爆発！' },
                    { head: 'STEP 2：公開鍵暗号の鍵ペア', body: 'A→Bへ密書を送るとき、Bが配った南京錠（<b>Bの公開鍵</b>）で閉め、Bだけの鍵（<b>Bの秘密鍵</b>）で開ける！' },
                    { head: 'STEP 3：ハイブリッド暗号', body: '実務のHTTPSは「データ本体は高速な<b>共通鍵</b>、その共通鍵の配送だけ安全な<b>公開鍵</b>」のいいとこ取り！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        暗号化と復号に同じ鍵を使う方式を <span class="ls-blank-chip" id="ls-chip-0">ア</span> 方式という。処理が高速な一方、事前に鍵を安全に相手へ渡すのが難しい <span class="ls-blank-chip" id="ls-chip-1">イ</span> 問題があり、10人のメンバー全員が互いに1対1で別々の鍵を持つには合計 <span class="ls-blank-chip" id="ls-chip-2">ウ</span> 本の鍵が必要になる。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🔓 図1：Aさん→Bさんへの公開鍵暗号フロー ＆ 表1：共通鍵 vs 公開鍵比較</div>
                        <div class="ls-img-figure">
                            <img src="./cafe_cat.png" alt="ミルキィ店長" class="ls-img-thumb">
                            <svg class="ls-svg-light" viewBox="0 0 350 104" style="flex:1;min-width:220px;" aria-label="公開鍵暗号フロー">
                                <rect x="8" y="14" width="76" height="74" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
                                <text x="46" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">送信者 A</text>
                                <text x="46" y="54" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">平文を暗号化</text>
                                <rect x="14" y="62" width="64" height="18" rx="4" fill="#fef3c7" stroke="#d97706"/>
                                <text x="46" y="74" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">［エ］でロック</text>

                                <path d="M86 50 L248 50" stroke="#dc2626" stroke-width="2.2"/>
                                <rect x="122" y="34" width="90" height="22" rx="4" fill="#fee2e2" stroke="#dc2626"/>
                                <text x="167" y="48" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">🔒 暗号文を送付</text>
                                <text x="167" y="72" text-anchor="middle" font-size="8" font-weight="700" fill="#64748b">🎩怪盗が盗聴しても開かない!</text>

                                <rect x="252" y="14" width="90" height="74" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
                                <text x="297" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">受信者 B</text>
                                <text x="297" y="54" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">暗号文を復号</text>
                                <rect x="258" y="62" width="78" height="18" rx="4" fill="#bbf7d0" stroke="#16a34a"/>
                                <text x="297" y="74" text-anchor="middle" font-size="8" font-weight="800" fill="#14532d">［オ］で開封</text>
                            </svg>
                        </div>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>方式</th><th>処理速度</th><th>10人の鍵総数</th><th>主な特徴</th></tr></thead>
                            <tbody>
                                <tr><td>［ア］方式</td><td>高速</td><td class="hl-blank">［ウ］本</td><td>鍵配送問題がある</td></tr>
                                <tr><td>公開鍵暗号方式</td><td>低速</td><td>20本 (2×10)</td><td>受信者の公開鍵は誰でも利用OK</td></tr>
                                <tr><td class="hl-blank">［キ］暗号</td><td>高速×安全</td><td>通信ごと生成</td><td>HTTPS(TLS)で採用！両方式の良いとこ取り</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        これを解決する公開鍵暗号方式では、<strong>図1</strong>のようにAさんがBさんへ秘密のメッセージを送るとき、Aさんは事前に公開されている <span class="ls-blank-chip" id="ls-chip-3">エ</span> を使って暗号化し、受け取ったBさんだけが持つ <span class="ls-blank-chip" id="ls-chip-4">オ</span> で復号する。ただし公開鍵暗号は計算負荷が大きく処理速度が <span class="ls-blank-chip" id="ls-chip-5">カ</span> ため、実際のWeb通信（HTTPS）では、本文を共通鍵で暗号化し、その共通鍵だけを相手の公開鍵で暗号化して送る <span class="ls-blank-chip" id="ls-chip-6">キ</span> 暗号方式が使われている。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：暗号化と復号に同じ1本の鍵を使う暗号方式（表1）', opts: ['共通鍵暗号', '公開鍵暗号', '量子鍵暗号', 'ハッシュ暗号'], ans: 0, hint: '送信者と受信者が「共通」の合鍵を共有して使う方式！', exp: '暗号化と復号に同一の鍵を使う方式を<strong>共通鍵暗号</strong>方式といいます。' },
                    { label: 'イ', title: '空欄［イ］：共通鍵自体を盗聴されずに相手へ渡すのが難しい課題', opts: ['鍵配送', '鍵枯渇', '鍵圧縮', '鍵衝突'], ans: 0, hint: '暗号化に使う「鍵」をどうやって安全に「配送」するかという問題！', exp: '通信前に合鍵を安全に共有しにくい課題を<strong>鍵配送</strong>問題といいます。' },
                    { label: 'ウ', title: '空欄［ウ］：10人全員が1対1で別々の共通鍵を持つときに必要な鍵の総本数', opts: ['45', '10', '20', '90'], ans: 0, hint: '公式 n × (n − 1) ÷ 2 に n = 10 を代入！（10 × 9 ÷ 2）', exp: '10 × 9 ÷ 2 ＝ <strong>45本</strong> になります（公開鍵暗号なら 2×10＝20本で済む！）。' },
                    { label: 'エ', title: '空欄［エ］：図1で送信者AがB宛ての平文を暗号化するときに使う鍵', opts: ['Bの公開鍵', 'Aの公開鍵', 'Aの秘密鍵', 'Bの秘密鍵'], ans: 0, hint: '受信者Bしか開けられない「Bの南京錠（公開鍵）」でロックするよ！', exp: '公開鍵暗号の暗号化には<strong>受信者Bの公開鍵</strong>を使用します。' },
                    { label: 'オ', title: '空欄［オ］：図1で受信者BがAからの暗号文を復号するときに使う鍵', opts: ['Bの秘密鍵', 'Aの秘密鍵', 'Bの公開鍵', 'Aの公開鍵'], ans: 0, hint: 'Bの公開鍵で締めた南京錠を開けられるのはB本人だけの鍵！', exp: 'Bの公開鍵で暗号化された文を復号できるのは<strong>受信者Bの秘密鍵</strong>だけです。' },
                    { label: 'カ', title: '空欄［カ］：公開鍵暗号方式のデメリット（表1）', opts: ['遅い', '速い', '一定', '不要'], ans: 0, hint: '大きな素数の計算など複雑な処理を行うため共通鍵よりずっと時間がかかる！', exp: '公開鍵暗号は処理速度が<strong>遅い</strong>ため、大容量データ本体は共通鍵で暗号化します。' },
                    { label: 'キ', title: '空欄［キ］：共通鍵の高速さと公開鍵の安全性を組み合わせた方式（表1）', opts: ['ハイブリッド', 'ストリーム', 'シンメトリ', 'ブルートフォース'], ans: 0, hint: 'ガソリン車＋電気の「ハイブリッド」と同じく2方式を組み合わせる！', exp: '両方式を組み合わせたHTTPS(TLS)の中核技術が<strong>ハイブリッド</strong>暗号方式です。' }
                ]
            },
            {
                shortName: '類題2（応用）：デジタル署名（ハッシュ検証）＆ 認証局(CA)の電子証明書',
                badge: 'デジタル署名検証フローSVG・暗号化vs署名対比表（全6空欄）',
                rescueSteps: [
                    { head: 'STEP 1：デジタル署名の鍵は逆！', body: '送信者Aが「本人が書いた証拠」を押すので、<b>Aの秘密鍵</b>で署名し、受信者Bは<b>Aの公開鍵</b>で検証する！' },
                    { head: 'STEP 2：ハッシュ関数で改ざん検知', body: '文書を固定長の要約値（<b>ハッシュ値</b>）へ変換！1文字でも書き換わるとハッシュ値が別物になって即バレ！' },
                    { head: 'STEP 3：偽の公開鍵を防ぐCA', body: '「この公開鍵は本当に本人の物か？」を第三者機関の<b>認証局(CA)</b>が<b>電子証明書</b>で保証する！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        データの「なりすまし」と「改ざん」を同時に防ぐ技術が<strong>図1</strong>の <span class="ls-blank-chip" id="ls-chip-0">ア</span> である。送信者Aはまず、文書から一方向性関数を使って元の文へ戻せない固定長の要約データである <span class="ls-blank-chip" id="ls-chip-1">イ</span> を生成し、それを本人しか持たない <span class="ls-blank-chip" id="ls-chip-2">ウ</span> で暗号化して署名データを作る。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">💮 図1：デジタル署名の生成＆検証フロー ＆ 表1：暗号化 vs デジタル署名</div>
                        <svg class="ls-svg-light" viewBox="0 0 460 116" aria-label="デジタル署名フロー">
                            <rect x="6" y="10" width="136" height="96" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                            <text x="74" y="25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">送信者 A（署名作成）</text>
                            <rect x="16" y="32" width="116" height="18" rx="4" fill="#ffffff" stroke="#93c5fd"/>
                            <text x="74" y="44" text-anchor="middle" font-size="8" font-weight="700" fill="#1e40af">元文書 → ［イ］算出</text>
                            <rect x="16" y="56" width="116" height="20" rx="4" fill="#fef3c7" stroke="#d97706"/>
                            <text x="74" y="69" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">［ウ］で暗号化＝署名</text>
                            <text x="74" y="96" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">文書＋署名を一緒に送信</text>

                            <path d="M144 58 L178 58" stroke="#475569" stroke-width="2.2"/>
                            <text x="161" y="50" text-anchor="middle" font-size="8" font-weight="800" fill="#475569">送付</text>

                            <rect x="180" y="10" width="274" height="96" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
                            <text x="317" y="25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">受信者 B（本人確認 ＆ 改ざん検知）</text>
                            <rect x="190" y="34" width="124" height="24" rx="4" fill="#ffffff" stroke="#86efac"/>
                            <text x="252" y="49" text-anchor="middle" font-size="8" font-weight="800" fill="#166534">①受信文書から［イ］算出</text>
                            <rect x="190" y="66" width="124" height="28" rx="4" fill="#dcfce7" stroke="#16a34a"/>
                            <text x="252" y="78" text-anchor="middle" font-size="8" font-weight="800" fill="#14532d">②署名を［エ］で復号</text>
                            <text x="252" y="90" text-anchor="middle" font-size="7.5" font-weight="700" fill="#15803d">→ 元の［イ］を取得</text>
                            <rect x="330" y="46" width="114" height="36" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
                            <text x="387" y="61" text-anchor="middle" font-size="8.5" font-weight="800" fill="#854d0e">①と②を比較！</text>
                            <text x="387" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#15803d">一致＝本人＆改ざん無</text>
                            <path d="M314 46 L330 58 M314 80 L330 70" stroke="#ca8a04" stroke-width="1.6"/>
                        </svg>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>目的</th><th>送信者が使う鍵</th><th>受信者が使う鍵</th><th>守る要素</th></tr></thead>
                            <tbody>
                                <tr><td>公開鍵暗号</td><td>受信者の公開鍵</td><td>受信者の秘密鍵</td><td>機密性（盗聴防止）</td></tr>
                                <tr><td class="hl-blank">［ア］</td><td class="hl-blank">［ウ］</td><td class="hl-blank">［エ］</td><td>完全性・真正性（改ざん/偽造防止）</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        受け取ったBさんは、添付の署名を <span class="ls-blank-chip" id="ls-chip-3">エ</span> で復号して得た要約値と、受信した文書から自ら計算した要約値を比較する。両者が一致すれば「途中で1文字も改ざんされておらず、A本人から送られた」と証明できる。さらに、この公開鍵自体が怪盗による偽物でないことを保証するため、信頼できる第三者機関である <span class="ls-blank-chip" id="ls-chip-4">オ</span> が公開鍵と持ち主を結び付ける <span class="ls-blank-chip" id="ls-chip-5">カ</span> を発行する。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：送信者の本人確認と改ざん検知を同時に実現する仕組み（図1・表1）', opts: ['デジタル署名', '二段階認証', 'パケット選別', 'サブネット化'], ans: 0, hint: '書類に押す「ハンコ（署名）」のデジタル版！', exp: '改ざん検知となりすまし防止を担う仕組みを<strong>デジタル署名</strong>といいます。' },
                    { label: 'イ', title: '空欄［イ］：文書から一方向性関数で生成される固定長の要約データ（図1）', opts: ['ハッシュ値', 'ポート番号', '乱数シード', 'パリティ列'], ans: 0, hint: '1文字でも変わると全く別の値になる「データの指紋」！', exp: '元に戻せない一方向計算で作る固定長の要約値を<strong>ハッシュ値</strong>といいます。' },
                    { label: 'ウ', title: '空欄［ウ］：送信者Aがデジタル署名を作成するときに使う鍵（図1・表1）', opts: ['Aの秘密鍵', 'Aの公開鍵', 'Bの秘密鍵', 'Bの公開鍵'], ans: 0, hint: '本人しか押せない「実印（ハンコ）」は送信者本人の秘密の鍵！', exp: 'デジタル署名の作成には<strong>送信者Aの秘密鍵</strong>を使います（公開鍵暗号と逆！）。' },
                    { label: 'エ', title: '空欄［エ］：受信者BがAのデジタル署名を検証するときに使う鍵（図1・表1）', opts: ['Aの公開鍵', 'Aの秘密鍵', 'Bの公開鍵', 'Bの秘密鍵'], ans: 0, hint: 'Aの秘密鍵で押されたハンコを確かめるには、Aとペアの公開鍵！', exp: 'Aの秘密鍵で作られた署名を復号・検証するのは<strong>送信者Aの公開鍵</strong>です。' },
                    { label: 'オ', title: '空欄［オ］：公開鍵が本人のものであることを証明する信頼できる第三者機関', opts: ['認証局(CA)', 'DNSサーバ', 'プロキシ局', 'ルータ局'], ans: 0, hint: 'Certificate Authority（CA）の日本語名！', exp: '公開鍵の正当性を公的に保証する第三者機関を<strong>認証局(CA)</strong>といいます。' },
                    { label: 'カ', title: '空欄［カ］：認証局(CA)が公開鍵と所有者の正当性を保証して発行する書類', opts: ['電子証明書', '履歴ログ表', '秘密鍵台帳', 'アクセス表'], ans: 0, hint: 'ブラウザの鍵マーク🔒をクリックすると見られる証明書！', exp: '認証局が発行し公開鍵の持ち主を保証するデジタル書類が<strong>電子証明書</strong>です。' }
                ]
            }
        ],
        redPenCases: [
            {
                id: 'cry-rp1', tab: '答案1：誰の鍵で暗号化？', student: '🐱 鍵ごっちゃ猫の答案',
                intro: 'AさんからBさんへ秘密メールを送るときの鍵選びが丸々逆だ！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '公開鍵暗号方式では公開鍵と秘密鍵の2本をペアにして通信を行うニャ。', isWrong: false },
                    { text: 'AさんがBさんへ秘密メールを送るとき、Aさんは「A自分の秘密鍵」で暗号化して送るニャ！', isWrong: true },
                    { text: '正しくは「受信者Bの公開鍵」で暗号化し、Bさんだけが「Bの秘密鍵」で復号するニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ もしAの秘密鍵で暗号化したら何が起きるか指摘せよ！',
                tsukkomiOpts: [
                    'Aの秘密鍵で暗号化するとAの公開鍵を持つ誰でも復号できて筒抜け！受信者Bの公開鍵を使え！',
                    'Aの秘密鍵で暗号化するとBさん本人も絶対に復号できなくなるからダメだ！',
                    '公開鍵暗号は暗号化も復号も両方「公開鍵」だけで行うのが正解だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'key_owner', name: '暗号化の鍵ごっちゃ病', tip: '暗号化＝【受信者の公開鍵】、復号＝【受信者の秘密鍵】！' },
                exp: 'Aの秘密鍵で暗号化すると「Aの公開鍵」を持つ怪盗まで全員復号できてしまいます！暗号化は<strong>受信者Bの公開鍵</strong>！'
            },
            {
                id: 'cry-rp2', tab: '答案2：署名をBの鍵で作る？', student: '🎩 偽装見習いシャドウの答案',
                intro: 'デジタル署名に使う鍵を公開鍵暗号と混同している！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'AさんがBさんへ契約書を送るとき、改ざん防止のためデジタル署名を付けるニャ。', isWrong: false },
                    { text: 'Aさんは契約書のハッシュ値を「Bの公開鍵」で暗号化してデジタル署名を作ったニャ！', isWrong: true },
                    { text: '正しくは「A自身の秘密鍵」で署名し、Bさんが「Aの公開鍵」で検証するニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ デジタル署名の鍵ルールをビシッと正せ！',
                tsukkomiOpts: [
                    'Bの公開鍵は誰でも使えるから本人証明にならない！署名は「送信者Aの秘密鍵」で作れ！',
                    'デジタル署名はハッシュ値を使わず必ず共通鍵だけで作成する決まりだ！',
                    'デジタル署名を作ると文書自体も自動的に読めなく暗号化される！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'sig_mix', name: '暗号化⇔デジタル署名あべこべ病', tip: '署名作成＝送信者の秘密鍵、署名検証＝送信者の公開鍵！' },
                exp: '誰でも入手できるBの公開鍵では怪盗でも偽造可能！本人証明の署名は<strong>送信者Aの秘密鍵</strong>で作ります。'
            },
            {
                id: 'cry-rp3', tab: '答案3：共通鍵5人＝5本？', student: '☕ 寝起きバリスタ猫の答案',
                intro: '共通鍵暗号の必要鍵本数を人数そのままにしてしまっている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '5人の社員全員が、それぞれ1対1で別々の共通鍵を使って暗号通信したいニャ。', isWrong: false },
                    { text: '5人いるので必要な共通鍵の総数は全部でちょうど5本あれば足りるニャ！', isWrong: true },
                    { text: '5人から2人を選ぶ組合せ n(n-1)÷2 で計算すると合計10本必要になるニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 共通鍵の本数公式を叩き込め！',
                tsukkomiOpts: [
                    '1対1のペア数 n×(n−1)÷2 ＝ 5×4÷2 ＝ 10本必要！人数が増えると爆発する！',
                    '共通鍵は1人あたり公開鍵と秘密鍵の2本ずつなので常に 2n＝10本だ！',
                    '5人全員で1本の共通鍵を共有するのが最も安全なので1本で十分だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'key_owner', name: '共通鍵本数カウントミス病', tip: '共通鍵の総数 ＝ n(n−1)÷2 ／ 公開鍵暗号の総数 ＝ 2n！' },
                exp: 'n人が1対1で通信する共通鍵の総数は <strong>n×(n−1)÷2</strong>（5人なら10本、10人なら45本）です！'
            }
        ],
        generateSpeedQ: () => {
            const pool = [
                { tag: '公開鍵暗号', text: 'A→Bへ暗号文を送るとき、Aが暗号化に使う鍵は？', o: ['Bの公開鍵', 'Bの秘密鍵', 'Aの公開鍵', 'Aの秘密鍵'], a: 0 },
                { tag: '公開鍵暗号', text: 'A→Bへ暗号文を送るとき、Bが復号に使う鍵は？', o: ['Bの秘密鍵', 'Bの公開鍵', 'Aの秘密鍵', 'Aの公開鍵'], a: 0 },
                { tag: 'デジタル署名', text: 'A→Bへデジタル署名を付けるとき、Aが使う鍵は？', o: ['Aの秘密鍵', 'Aの公開鍵', 'Bの秘密鍵', 'Bの公開鍵'], a: 0 },
                { tag: 'デジタル署名', text: 'A→Bへ届いたデジタル署名をBが検証するとき使う鍵は？', o: ['Aの公開鍵', 'Aの秘密鍵', 'Bの公開鍵', 'Bの秘密鍵'], a: 0 },
                { tag: '鍵の本数', text: '6人が1対1で共通鍵暗号を使うとき必要な鍵の本数は？', o: ['15本', '6本', '12本', '30本'], a: 0 },
                { tag: '改ざん検知', text: '1文字変わると別値になる固定長の要約データは？', o: ['ハッシュ値', 'ポート番号', 'パケット長', 'ビット幅'], a: 0 },
                { tag: '本人保証', text: '公開鍵が本人のものか電子証明書で保証する第三者機関は？', o: ['認証局(CA)', 'DNSサーバ', 'ハブ', 'ルータ'], a: 0 },
                { tag: 'HTTPS', text: '共通鍵の高速さと公開鍵の安全性を組み合わせた方式は？', o: ['ハイブリッド暗号', '単一鍵暗号', 'シーザー暗号', 'ストリーム暗号'], a: 0 }
            ];
            const p = pool[Math.floor(Math.random() * pool.length)];
            const ansTxt = p.o[p.a];
            const sh = [...p.o].sort(() => Math.random() - 0.5);
            return { tag: p.tag, text: p.text, opts: sh, ans: sh.indexOf(ansTxt) };
        },
        projectorQuestions: [
            { badge: 'LIVE Q1 // 公開鍵暗号', q: 'AさんからBさんへ公開鍵暗号で秘密メッセージを送る。暗号化に使う鍵は？', choices: ['① Aの公開鍵', '② Aの秘密鍵', '③ Bの公開鍵', '④ Bの秘密鍵'], ans: 2, exp: '暗号化は「受信者Bの公開鍵」、復号は「受信者Bの秘密鍵」！' },
            { badge: 'LIVE Q2 // デジタル署名', q: 'AさんからBさんへ送る文書にデジタル署名を付ける。署名作成に使う鍵は？', choices: ['① Aの公開鍵', '② Aの秘密鍵', '③ Bの公開鍵', '④ Bの秘密鍵'], ans: 1, exp: '本人しか押せないハンコ＝「送信者Aの秘密鍵」！検証は「Aの公開鍵」！' },
            { badge: 'LIVE Q3 // 鍵の本数', q: '8人が1対1で別々の共通鍵を持つとき、必要な共通鍵は全部で何本？', choices: ['① 8本', '② 16本', '③ 28本', '④ 56本'], ans: 2, exp: '8 × 7 ÷ 2 ＝ 28本！' },
            { badge: 'LIVE Q4 // 認証局(CA)', q: '公開鍵の持ち主が本物であることを「電子証明書」で保証する第三者機関は？', choices: ['① DNS', '② 認証局(CA)', '③ DHCP', '④ ISP'], ans: 1, exp: 'なりすまし公開鍵（中間者攻撃）を防ぐのが認証局(CA)の電子証明書！' },
            { badge: 'LIVE Q5 // HTTPSの仕組み', q: '本文は高速な共通鍵で暗号化し、その共通鍵を公開鍵で安全に送る方式は？', choices: ['① ハイブリッド暗号', '② シーザー暗号', '③ ハッシュ暗号', '④ 量子暗号'], ans: 0, exp: 'HTTPS(TLS)の中核技術「ハイブリッド暗号方式」！' }
        ]
    });

    window.appExamSuite = suite;
    const bindBtns = () => {
        document.getElementById('btn-suite-mock')?.addEventListener('click', () => suite.openMock());
        document.getElementById('btn-suite-hub')?.addEventListener('click', () => suite.openHub());
        document.querySelectorAll('[data-suite-open="mock"]').forEach((b) => b.addEventListener('click', () => suite.openMock()));
        document.querySelectorAll('[data-suite-open="hub"]').forEach((b) => b.addEventListener('click', () => suite.openHub()));
    };
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bindBtns);
    else bindBtns();
})();
