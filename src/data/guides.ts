import type { CollectionEntry } from 'astro:content';

export type GuideId = 'beans' | 'roasting' | 'home-roasting' | 'brewing' | 'equipment';

export interface GuideMeta {
	id: GuideId;
	href: string;
	shortTitle: string;
	title: string;
	badge: string;
	icon: string;
	summary: string;
	readingMinutes: number;
}

export interface RecommendedGuideLink {
	href: string;
	label: string;
	title: string;
	description: string;
	icon: string;
	role: 'primary' | 'secondary';
}

export const GUIDE_HUB = {
	href: '/guide/',
	shortTitle: '基礎知識トップ',
	title: 'おうちコーヒー基礎知識｜豆・焙煎・抽出・器具',
	description:
		'自家焙煎歴15年の管理人（珈琲豆仙人）が体系化したおうちコーヒー基礎知識ハブ。豆の選び方、焙煎の科学、手網焙煎の始め方、おすすめの淹れ方（高木まろやか式）、器具選びをわかりやすくまとめました。',
	icon: '📖',
};

export const GUIDE_PAGES: GuideMeta[] = [
	{
		id: 'beans',
		href: '/guide/beans/',
		shortTitle: '豆の基礎',
		title: 'コーヒー豆の基礎知識（品種・産地・精製法・グレード）',
		badge: '豆の選び方',
		icon: '☕',
		summary:
			'アラビカ種とロブスタ種、標高と産地の香味傾向、5大精製プロセス、スペシャルティ〜コモディティのグレード基準まで網羅します。',
		readingMinutes: 7,
	},
	{
		id: 'roasting',
		href: '/guide/roasting/',
		shortTitle: '焙煎の科学',
		title: '焙煎と味わいの科学（焙煎度・苦味と酸味・鮮度と保存）',
		badge: '味・鮮度',
		icon: '🔥',
		summary:
			'浅煎り〜深煎りで変わる香味成分、クロロゲン酸類が生む心地よい苦味の仕組み、エイジングと正しい保存方法を解説します。',
		readingMinutes: 8,
	},
	{
		id: 'home-roasting',
		href: '/guide/home-roasting/',
		shortTitle: '手網焙煎',
		title: '手網焙煎・自家焙煎の始め方（道具・生豆水洗い・コンロ・手順）',
		badge: '実践ガイド',
		icon: '🍳',
		summary:
			'1回100〜150gの適量、焙煎直前の生豆水洗い、Siセンサー対策とカセットコンロ選び、1ハゼ/2ハゼの見極めを実体験ベースで詳解。',
		readingMinutes: 9,
	},
	{
		id: 'brewing',
		href: '/guide/brewing/',
		shortTitle: 'おすすめの淹れ方',
		title: '抽出理論とおすすめの淹れ方（高木まろやか式・焙煎度別レシピ）',
		badge: '管理人推し',
		icon: '🫗',
		summary:
			'器具を選ばず雑味を抑える管理人おすすめの「高木まろやか式」3ステップと、焙煎度別の湯温・挽き目・味調整チャートを整理。',
		readingMinutes: 8,
	},
	{
		id: 'equipment',
		href: '/guide/equipment/',
		shortTitle: '器具の選び方',
		title: 'おうちコーヒー器具の選び方と揃え方（優先順位・ミル・マシン）',
		badge: '道具選び',
		icon: '⚙️',
		summary:
			'失敗しない投資の順番、コニカル/フラット/プロペラ刃の違い、ドリッパー形状・材質比較、マシン導入前の確認事項を解説します。',
		readingMinutes: 7,
	},
];

export const HOME_ROASTING_AFFILIATE_LINKS = {
	roastNet: {
		amazon:
			'https://af.moshimo.com/af/c/click?a_id=5750806&p_id=170&pc_id=185&pl_id=27060&s_v=b5Rz2dtPAnup&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25B3%25E3%2583%25BC%25E3%2583%2592%25E3%2583%25BC%2520%25E7%2584%2599%25E7%2585%258E%2520%25E6%2589%258B%25E7%25B6%25B2',
		rakuten:
			'https://hb.afl.rakuten.co.jp/hgc/06bf284d.0ec76ac0.06bf284e.9bf246b7/?pc=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%20%E7%84%99%E7%85%8E%20%E6%89%8B%E7%B6%B2%2F',
		yahoo:
			'https://af.moshimo.com/af/c/click?a_id=5750806&p_id=1225&pc_id=1925&pl_id=27061&s_v=b5Rz2dtPAnup&url=https%3A%2F%2Fshopping.yahoo.co.jp%2Fsearch%3Fp%3D%25E3%2582%25B3%25E3%2583%25BC%25E3%2583%2592%25E3%2583%25BC%2520%25E7%2584%2599%25E7%2585%258E%2520%25E6%2589%258B%25E7%25B6%25B2',
	},
	cassetteStove: {
		amazon:
			'https://af.moshimo.com/af/c/click?a_id=5750806&p_id=170&pc_id=185&pl_id=27060&s_v=b5Rz2dtPAnup&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25A4%25E3%2583%25AF%25E3%2582%25BF%25E3%2583%258B%2520%25E3%2582%25AB%25E3%2582%25BB%25E3%2583%2583%25E3%2583%2588%25E3%2582%25B3%25E3%2583%25B3%25E3%2583%25AD',
	},
	greenBeans: {
		amazon:
			'https://af.moshimo.com/af/c/click?a_id=5750806&p_id=170&pc_id=185&pl_id=27060&s_v=b5Rz2dtPAnup&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25B3%25E3%2583%25BC%25E3%2583%2592%25E3%2583%25BC%2520%25E7%2594%259F%25E8%25B1%2586%2520%25E7%2584%2599%25E7%2585%258E%25E7%2594%25A8',
	},
} as const;

const RE_HOME_ROASTING = /生豆|green-coffee-beans|roaster|roast-kit|自家焙煎|first-crack|1ハゼ|oven.*roast|焙煎機|焙煎キット|手網|chimney|煙突|weight-loss|歩留まり|roasting-essential-tools|周辺道具/i;
const RE_STORAGE = /stocker|ストッカー|canister|キャニスター|保存容器/i;
const RE_MACHINE_PRIORITY =
	/espresso|エスプレッソ|全自動|full-?auto|portafilter|ポルタフィルター|knock-box|ノックボックス|delonghi|デロンギ/i;
const RE_EQUIPMENT =
	/(?:\bmill\b|grinder|グラインダー|(?:コーヒー|手挽き|手動|電動|セラミック|ポーレックス|タイムモア|カリタ.*ナイスカット)ミル|ミル(?!ク)|nice-cut|ナイスカット|espresso|エスプレッソ|全自動|コーヒーメーカー|milk-pitcher|ミルクピッチャー|knock-box|ノックボックス|portafilter|ポルタフィルター|delonghi|デロンギ|melitta-full-auto)/i;
const RE_BEANS_OR_PACK =
	/coffee-beans|珈琲豆|コーヒー豆|アイスコーヒー.*ギフト|drip-coffee|drip-bag|ドリップバッグ|水出し.*パック|cold-brew.*pack/i;
const RE_BREWING_GEAR =
	/dripper|ドリッパー|kettle|ケトル|ドリップポット|drip-pot|aeropress|エアロプレス|french-press|フレンチプレス|carafe|カラフェ|server|サーバー|filter|フィルター|siphon|サイフォン|drip-stand|ドリップスタンド|mug|マグ|cofil|v60|kalita-wdc|kalita-wave|portable-coffee-maker|ポータブルコーヒーメーカー/i;
const RE_ROAST_FOCUS = /浅煎り|深煎り|light-roast|dark-roast|自家焙煎珈琲豆|home-roasted/i;

/**
 * 記事のスラッグ・タイトル・メディア種別に応じて、読者へ案内する基礎知識ページ（主・副2件）を返す。
 */
export function getRecommendedGuidesForPost(
	slug: string,
	title: string,
	mediaType?: string
): RecommendedGuideLink[] {
	const text = `${slug} ${title}`.toLowerCase();

	// 1. 生豆・焙煎機・焙煎キット記事 -> 自家焙煎ガイド（主）＋ 焙煎の科学（副）
	if (RE_HOME_ROASTING.test(text)) {
		return [
			{
				href: '/guide/home-roasting/',
				label: '自家焙煎を始める',
				title: '手網焙煎・自家焙煎の始め方完全ガイド',
				description:
					'1回100〜150gの適量、焙煎直前の生豆水洗い、Siセンサー対策、1ハゼ/2ハゼの見極めまで実践手順を解説。',
				icon: '🍳',
				role: 'primary',
			},
			{
				href: '/guide/roasting/',
				label: '焙煎の仕組みを知る',
				title: '焙煎と味わいの科学（焙煎度・苦味・保存）',
				description:
					'浅煎り〜深煎りの味変化、クロロゲン酸類が生む苦味、焙煎後のエイジングと保存方法の基本をまとめています。',
				icon: '🔥',
				role: 'secondary',
			},
		];
	}

	// 2. 保存容器・ストッカー記事 -> 鮮度と保存（主）＋ 器具選び（副）
	if (RE_STORAGE.test(text)) {
		return [
			{
				href: '/guide/roasting/#storage',
				label: '鮮度と保存の基本',
				title: 'コーヒー豆の鮮度・エイジングと正しい保存方法',
				description:
					'豆のまま・粉それぞれの劣化スピード、ガス抜きの目安、常温・冷凍保存で結露を防ぐポイントを解説。',
				icon: '🔥',
				role: 'primary',
			},
			{
				href: '/guide/equipment/',
				label: '道具の揃え方',
				title: 'おうちコーヒー器具の選び方と揃え方',
				description:
					'ミル・スケール・保存容器など、美味しさと再現性を上げるための投資優先順位を整理しています。',
				icon: '⚙️',
				role: 'secondary',
			},
		];
	}

	// 3. エスプレッソ・全自動マシン・周辺機器（ドリッパー/フィルター語の誤マッチより先に機器側へ）-> 器具選び（主）＋ 抽出理論（副）
	if (!RE_BEANS_OR_PACK.test(text) && RE_MACHINE_PRIORITY.test(text)) {
		return [
			{
				href: '/guide/equipment/',
				label: '器具の基礎知識',
				title: 'おうちコーヒー器具の選び方と揃え方',
				description:
					'コニカル刃・フラット刃・プロペラ刃の違いや、ミル・マシン導入前に確認したいメンテナンスと選び方の基準を解説。',
				icon: '⚙️',
				role: 'primary',
			},
			{
				href: '/guide/brewing/',
				label: '挽き目と淹れ方',
				title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
				description:
					'挽き目・湯温・粉湯比のバランスや、器具を選ばずまろやかに淹れられる管理人おすすめの「高木まろやか式」を紹介。',
				icon: '🫗',
				role: 'secondary',
			},
		];
	}

	// 4. 抽出器具（エアロプレス・ドリッパー・ケトル・サーバー等）-> 抽出理論（主）＋ 器具選び（副）
	if (RE_BREWING_GEAR.test(text) && !RE_BEANS_OR_PACK.test(text)) {
		return [
			{
				href: '/guide/brewing/',
				label: '抽出理論・おすすめの淹れ方',
				title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
				description:
					'焙煎度別の適正湯温や味調整チャート、注湯技術に頼らず旨味を引き出す「高木まろやか式」の3ステップを解説。',
				icon: '🫗',
				role: 'primary',
			},
			{
				href: '/guide/equipment/',
				label: '器具比較の基準',
				title: 'おうちコーヒー器具の選び方と揃え方',
				description:
					'円錐・台形・フラット底ドリッパーの構造差や、ケトル・スケールの投資優先順位を体系的に確認できます。',
				icon: '⚙️',
				role: 'secondary',
			},
		];
	}

	// 4. ミル・グラインダー・マシン・周辺ギア記事（豆/パック名のみの誤マッチを除外）-> 器具選び（主）＋ 抽出理論（副）
	if (
		!RE_BEANS_OR_PACK.test(text) &&
		(RE_EQUIPMENT.test(text) || mediaType === 'grinder' || mediaType === 'machine')
	) {
		return [
			{
				href: '/guide/equipment/',
				label: '器具の基礎知識',
				title: 'おうちコーヒー器具の選び方と揃え方',
				description:
					'コニカル刃・フラット刃・プロペラ刃の違いや、ミル・マシン導入前に確認したいメンテナンスと選び方の基準を解説。',
				icon: '⚙️',
				role: 'primary',
			},
			{
				href: '/guide/brewing/',
				label: '挽き目と淹れ方',
				title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
				description:
					'挽き目・湯温・粉湯比のバランスや、器具を選ばずまろやかに淹れられる管理人おすすめの「高木まろやか式」を紹介。',
				icon: '🫗',
				role: 'secondary',
			},
		];
	}

	// 5. ドリッパー・ケトル系（mediaType フォールバック、豆・パックは除外）-> 抽出理論（主）＋ 器具選び（副）
	if (!RE_BEANS_OR_PACK.test(text) && (mediaType === 'dripper' || mediaType === 'kettle')) {
		return [
			{
				href: '/guide/brewing/',
				label: '抽出理論・おすすめの淹れ方',
				title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
				description:
					'焙煎度別の適正湯温や味調整チャート、注湯技術に頼らず旨味を引き出す「高木まろやか式」の3ステップを解説。',
				icon: '🫗',
				role: 'primary',
			},
			{
				href: '/guide/equipment/',
				label: '器具比較の基準',
				title: 'おうちコーヒー器具の選び方と揃え方',
				description:
					'円錐・台形・フラット底ドリッパーの構造差や、ケトル・スケールの投資優先順位を体系的に確認できます。',
				icon: '⚙️',
				role: 'secondary',
			},
		];
	}

	// 6. 焙煎済みの浅煎り・深煎り・自家焙煎豆記事 -> ドリップ方法（主）＋ 焙煎の科学（副）
	if (RE_ROAST_FOCUS.test(text)) {
		return [
			{
				href: '/guide/brewing/',
				label: 'おすすめの淹れ方',
				title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
				description:
					'浅煎りの90〜93℃抽出や深煎りの80〜85℃低温抽出、器具を問わず雑味を抑える「高木まろやか式」ドリップ法を解説。',
				icon: '🫗',
				role: 'primary',
			},
			{
				href: '/guide/roasting/',
				label: '焙煎度と香味の仕組み',
				title: '焙煎と味わいの科学（浅煎り〜深煎り・保存）',
				description:
					'焙煎の進み具合で酸味・甘み・苦味がどう変化するか、豆を最後まで美味しく保てる保存方法とともに解説します。',
				icon: '🔥',
				role: 'secondary',
			},
		];
	}

	// 7. その他の焙煎済み豆・粉・水出しパック・ギフト記事 -> ドリップ方法（主）＋ 豆の基礎（副）
	return [
		{
			href: '/guide/brewing/',
			label: 'おすすめの淹れ方',
			title: '抽出理論とおすすめの淹れ方（高木まろやか式）',
			description:
				'買った豆を自宅のやかんやドリッパーで雑味なくまろやかに淹れる管理人おすすめ「高木まろやか式」と焙煎度別レシピを紹介。',
			icon: '🫗',
			role: 'primary',
		},
		{
			href: '/guide/beans/',
			label: '豆の選び方・スペック',
			title: 'コーヒー豆の基礎知識（品種・産地・精製法・グレード）',
			description:
				'ウォッシュド・ナチュラル等の精製法の違いや、当ブログのコーヒー豆スペックカード（COE/Specialty等）の見方を解説。',
			icon: '☕',
			role: 'secondary',
		},
	];
}

export interface RecommendedToolLink {
	href: string;
	badge: string;
	title: string;
	description: string;
	cta: string;
}

export function getRecommendedToolForPost(
	slug: string,
	title: string,
	mediaType?: string
): RecommendedToolLink {
	const text = `${slug} ${title}`.toLowerCase();
	if (/cold-brew|水出し/.test(text)) {
		return {
			href: '/tools/drip-recipe/?method=coldbrew',
			badge: '🧊 抽出計算機（水出しモード）',
			title: '水出しコーヒーの豆量・水量バランス計算機',
			description: '水出しボトルや点滴式の容量に合わせて、ちょうど良い豆のグラム数をすぐ計算できます。',
			cta: '水出しレシピを計算 →',
		};
	}
	if (/french-press|フレンチプレス/.test(text)) {
		return {
			href: '/tools/drip-recipe/?method=press',
			badge: '🫖 抽出計算機（フレンチプレス＋4分タイマー）',
			title: 'フレンチプレス粉量・湯量計算＆4分タイマー',
			description: 'サーバーの容量に合わせて粉量と湯量を自動算出し、4分間浸漬タイマーもそのまま使えます。',
			cta: '計算機＆タイマーを開く →',
		};
	}
	if (/grind-settings|挽き目|aging|飲み頃|ガラスビン/.test(text)) {
		return {
			href: '/tools/drip-recipe/',
			badge: '🧮 抽出計算機＆タイマー',
			title: 'ハンドドリップ抽出レシピ＆湯量計算機',
			description: '杯数や好みの濃さに合わせた豆(g)・湯量(ml)・適正湯温(℃)を即算出し、2分蒸らしタイマーも使えます。',
			cta: 'レシピを計算してみる →',
		};
	}
	if (/weight-loss|yield|歩留まり|目減り|chimney|煙突|essential-tools|周辺道具|roasting-log-insights|washing-experiment|first-crack|oven-toaster/.test(text)) {
		return {
			href: '/tools/roast-yield/',
			badge: '🔥 焙煎歩留まり計算機',
			title: '焙煎歩留まり＆必要生豆 計算機',
			description: '生豆と焙煎後の重さ(g)から減少率・推定焙煎度・杯数・飲み頃日を即算出。杯数からの必要生豆量逆算や焙煎メモコピーにも対応しています。',
			cta: '歩留まりを計算してみる →',
		};
	}
	if (
		/roast|green-coffee|生豆|焙煎|kaldi|カルディ|grinder|mill|ミル|ナイスカット|espresso|melitta|stocker/.test(text) ||
		mediaType === 'grinder' ||
		mediaType === 'machine'
	) {
		return {
			href: '/tools/cost-calculator/',
			badge: '💰 実用コスパ計算機',
			title: 'コーヒー1杯単価＆年間コスパシミュレーター',
			description: '1日の杯数・豆価格・生豆の焙煎歩留まり(78〜86%)から、1杯あたりの原価と道具代の回収月数を試算できます。',
			cta: '1杯単価を計算してみる →',
		};
	}
	return {
		href: '/tools/drip-recipe/',
		badge: '🧮 抽出計算機＆タイマー',
		title: 'ハンドドリップ抽出レシピ＆湯量計算機',
		description: '杯数や好みの濃さに合わせた豆(g)・湯量(ml)・適正湯温(℃)を即算出し、2分蒸らしタイマーも使えます。',
		cta: 'レシピを計算してみる →',
	};
}

/**
 * 各基礎知識ページの下部に表示する関連既存記事を自動抽出する。
 */
export function filterPostsForGuide(
	guideId: GuideId,
	posts: CollectionEntry<'blog'>[],
	limit = 6
): CollectionEntry<'blog'>[] {
	const scored = posts
		.filter((post) => !post.data.noindex)
		.map((post) => {
			const text = `${post.id} ${post.data.title}`.toLowerCase();
			const mediaType = post.data.mediaType || '';
			let score = 0;

			if (guideId === 'home-roasting') {
				if (RE_HOME_ROASTING.test(text)) score += 100;
				else if (/home-roasted|roasting|焙煎|生豆/i.test(text)) score += 40;
				else if (/dark-roast|light-roast|深煎り|浅煎り/i.test(text)) score += 15;
			} else if (guideId === 'beans') {
				if (RE_HOME_ROASTING.test(text)) score -= 20;
				if (RE_BEANS_OR_PACK.test(text) || mediaType === 'beans') score += 50;
				if (/single-origin|geisha|kona|ethiopia|mandheling|blue-mountain|commodity|specialty/i.test(text)) {
					score += 40;
				}
				if (/guide|ranking|vs-comparison/i.test(post.id)) score += 10;
			} else if (guideId === 'roasting') {
				if (RE_STORAGE.test(text)) score += 80;
				if (RE_ROAST_FOCUS.test(text)) score += 70;
				if (/first-crack|1ハゼ|aging|飲み頃|oven.*roast|長時間焙煎/i.test(text)) score += 50;
				if (RE_HOME_ROASTING.test(text)) score += 30;
				if (mediaType === 'beans') score += 10;
			} else if (guideId === 'brewing') {
				if (RE_BREWING_GEAR.test(text) && !RE_BEANS_OR_PACK.test(text)) score += 60;
				else if (!RE_BEANS_OR_PACK.test(text) && (mediaType === 'dripper' || mediaType === 'kettle')) score += 45;
				if (/cold-brew|水出し|aeropress|french-press|v60|kalita-wave/i.test(text)) score += 30;
				if (!/green-coffee|生豆/.test(text) && /extraction|抽出|ドリップ|プレス|挽き目|grind|飲み頃|aging/i.test(text)) {
					score += 45;
				}
			} else if (guideId === 'equipment') {
				if (!RE_BEANS_OR_PACK.test(text) && RE_EQUIPMENT.test(text)) score += 70;
				else if (!RE_BEANS_OR_PACK.test(text) && (mediaType === 'grinder' || mediaType === 'machine')) score += 55;
				if (RE_STORAGE.test(text)) score += 30;
				if (!RE_BEANS_OR_PACK.test(text) && (mediaType === 'dripper' || mediaType === 'kettle')) score += 20;
			}

			if (score > 0 && post.data.featured) score += 8;
			return { post, score };
		})
		.filter((item) => item.score > 0)
		.sort((a, b) => {
			if (b.score !== a.score) return b.score - a.score;
			return b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf();
		});

	return scored.slice(0, limit).map((item) => item.post);
}
