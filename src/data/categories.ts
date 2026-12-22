import type { CollectionEntry } from 'astro:content';

export type ArticleKind = 'guide' | 'record';
export type ArticleGroupId = 'roast-log' | 'brew-mill' | 'guides';

export interface ArticleGroupMeta {
	id: ArticleGroupId;
	label: string;
	description: string;
}

export const ARTICLE_GROUPS: ArticleGroupMeta[] = [
	{
		id: 'roast-log',
		label: '焙煎の記録',
		description: '手網やオーブン、回転ドラムでの焙煎実験や下処理・ハゼ音の記録。',
	},
	{
		id: 'brew-mill',
		label: '保存・抽出・ミルの記録',
		description: '常温・密封ガラスビンでの飲み頃推移や、電動ミルの挽き目検証。',
	},
	{
		id: 'guides',
		label: '選び方・比較ガイド',
		description: '生豆1kgや家庭用焙煎機・手回しキットの仕様整理と選び方。',
	},
];

export function isGuidePost(post: { id: string; data: { tags?: string[] } }): boolean {
	return Boolean(
		post.data.tags?.some((t) => /angle:(guide|comparison|ranking)/i.test(t)) ||
			/guide|comparison|ranking/i.test(post.id)
	);
}

export function getArticleKindLabel(post: { id: string; data: { tags?: string[] } }): 'ガイド' | '記録' {
	return isGuidePost(post) ? 'ガイド' : '記録';
}

export function getArticleGroupId(post: CollectionEntry<'blog'>): ArticleGroupId {
	if (isGuidePost(post)) return 'guides';
	const media = post.data.mediaType || '';
	const text = `${post.id} ${(post.data.tags || []).join(' ')}`;
	if (
		media === 'grinder' ||
		media === 'dripper' ||
		media === 'kettle' ||
		/aging|storage|grind|grinder|brew|drip|press/i.test(text)
	) {
		return 'brew-mill';
	}
	return 'roast-log';
}

export function groupPostsByTheme(posts: CollectionEntry<'blog'>[]) {
	return ARTICLE_GROUPS.map((group) => ({
		...group,
		posts: posts.filter((post) => getArticleGroupId(post) === group.id),
	})).filter((group) => group.posts.length > 0);
}
