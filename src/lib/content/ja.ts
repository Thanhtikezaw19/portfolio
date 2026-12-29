import type { Content } from './types.js';

// Japanese text. Keep it in step with en.ts.
export const ja: Content = {
	intro:
		'横浜在住のフルスタックエンジニアです。Ruby on Rails、Laravel、SvelteKit、Vue.jsを使ってWebアプリケーションを開発しています。',
	role: 'フルスタックエンジニア',
	lead: 'Webアプリケーション開発の経験は5年です。チームでのAPI設計、新機能の開発、レガシーコードの改善に携わってきました。',
	projects: {
		fastdtr: {
			kind: '勤怠管理システム',
			summary: '世界各地のリモートワーカーが利用する、勤怠管理のWebアプリケーションです。',
			facts: [
				['会社', 'Bruntwork'],
				['担当', 'フルスタック開発'],
				['利用者', '世界各地のリモートワーカー']
			],
			stack: [
				['バックエンド', 'Ruby on Rails'],
				['フロントエンド', 'SvelteKit'],
				['データベース', 'MySQL']
			],
			contributions: [
				'他部門のメンバーと協力し、勤怠管理の新機能を設計、開発、リリース',
				'タイムシート管理システムに外部APIを連携',
				'開発チームでAPIを設計',
				'アクセスが集中する時間帯も安定して動くバックエンドを開発',
				'レガシーコードをリファクタリングし、設計を刷新して保守性を改善',
				'UIとUXを改善'
			]
		},
		datora: {
			kind: 'SaaSプラットフォーム',
			summary: 'バックエンドにRails、フロントエンドにVue.jsを使ったSaaSプラットフォームです。',
			facts: [
				['種類', 'SaaS'],
				['実行環境', 'Dockerコンテナ'],
				['デプロイ', 'AWS CI/CD']
			],
			stack: [
				['バックエンド', 'Ruby on Rails、Trailblazer'],
				['フロントエンド', 'Vue.js'],
				['データベース', 'MySQL'],
				['デリバリー', 'AWS CI/CD、Docker']
			]
		},
		tikkat: {
			kind: 'イベント管理',
			summary: 'SMS配信サービスと決済サービスを連携した、イベント管理システムです。',
			facts: [
				['種類', 'イベント管理システム'],
				['通知', 'SMS配信サービス'],
				['決済', '決済サービス']
			],
			stack: [
				['バックエンド', 'Laravel'],
				['フロントエンド', 'Vue.js'],
				['データベース', 'MySQL'],
				['外部連携', 'SMS配信サービス、決済サービス']
			]
		},
		'mds-myanmar': {
			kind: '会員管理アプリ',
			summary: '顧客登録と会員管理のためのプログレッシブWebアプリ(PWA)です。',
			facts: [
				['種類', 'プログレッシブWebアプリ(PWA)'],
				['対象業務', '顧客登録、会員管理']
			],
			stack: [
				['バックエンド', 'Laravel'],
				['フロントエンド', 'Vue.js'],
				['データベース', 'MySQL']
			]
		},
		'yoma-connect': {
			kind: '人事管理',
			summary: '人事管理システムのWebアプリケーションです。',
			facts: [
				['種類', 'Webアプリケーション'],
				['対象業務', '人事業務']
			],
			stack: [
				['バックエンド', 'Laravel'],
				['フロントエンド', 'Vue.js'],
				['データベース', 'MySQL']
			]
		}
	},
	jobs: [
		{
			company: 'Bruntwork',
			role: 'フルスタックエンジニア',
			when: '2024年9月〜2026年10月',
			did: [
				'他部門のメンバーと協力し、勤怠管理システムの新機能を開発',
				'タイムシート管理システムに外部APIを連携',
				'開発チームでAPIを設計し、アクセス集中時も安定して動くバックエンドを開発',
				'レガシーコードをリファクタリングして保守性を高め、UIとUXを改善'
			],
			tech: 'Ruby on Rails、SvelteKit、TypeScript、MySQL、REST API、Tailwind、Bootstrap'
		},
		{
			company: 'Onenex',
			role: 'フルスタックエンジニア',
			when: '2023年11月〜2024年8月',
			did: [
				'他部門のメンバーと協力し、Webアプリケーションの新機能をリリース',
				'バックエンドエンジニアとAPIを設計し、外部サービスを連携',
				'アクセスの多いWebサイトやアプリケーションのバックエンドを開発',
				'レガシーコードのリファクタリングと単体テストの作成'
			],
			tech: 'Laravel、Ruby on Rails、Vue.js、Nuxt.js、jQuery、TypeScript、MySQL、REST API、PWA、Tailwind、Bootstrap'
		},
		{
			company: 'Metateam Myanmar',
			role: 'フルスタックソフトウェアエンジニア',
			when: '2022年2月〜2023年10月',
			did: [
				'クライアントの要望に合わせたWebアプリケーションを開発',
				'レスポンシブデザインの実装とWebサイトの表示速度の改善',
				'速度、拡張性、セキュリティの面からWebアプリケーションを最適化',
				'利用者への影響を抑えながら技術的な問題に対応'
			],
			tech: 'Ruby on Rails、Trailblazer、Vue.js、jQuery、MySQL、REST API、Docker、CircleCI、Bootstrap'
		}
	],
	skills: [
		['プログラミング言語', 'Ruby、PHP、JavaScript、TypeScript'],
		[
			'フロントエンド',
			'SvelteKit、Vue.js、Nuxt.js、jQuery、HTML、CSS、SCSS、Bootstrap、Tailwind、Vuetify、PrimeVue、PrimeFlex'
		],
		['バックエンド', 'Ruby on Rails、Trailblazer、Laravel、Node.js、Express.js'],
		['データベース', 'MySQL、PostgreSQL、MongoDB'],
		['API、認証', 'REST、JSON、XML、OAuth 2.0'],
		['デリバリー', 'Git、GitHub Actions、GitLab Pipelines、CircleCI、Docker、Linux'],
		['設計、開発手法', 'MVC、Lucidアーキテクチャ、アジャイル、スクラム']
	],
	languages: [
		['ビルマ語', '母語'],
		['英語', 'TOEIC 830点'],
		['日本語', '基礎(N5)']
	],
	certifications: [
		{
			name: 'AWS Certified Cloud Practitioner',
			detail: 'Amazon Web Services',
			when: '2026年3月取得(有効期限: 2029年3月)'
		},
		{
			name: 'TOEIC Listening & Reading 830点',
			detail: 'リスニング425点、リーディング405点',
			when: '2026年4月受験(個人情報は非表示)'
		}
	],
	education: { degree: 'コンピュータサイエンス学士', school: 'ヤンゴンコンピュータ大学' },
	ui: {
		skip: '本文へ移動',
		menu: 'メインメニュー',
		sections: {
			work: { menu: '実績', title: '制作実績', other: 'Projects' },
			experience: { menu: '経歴', title: '職務経歴', other: 'Experience' },
			skills: { menu: 'スキル', title: 'スキル', other: 'Skills' },
			contact: { menu: '連絡先', title: 'お問い合わせ', other: 'Let’s talk' }
		},
		seeWork: '実績を見る',
		contactMe: '問い合わせる',
		resume: '英文履歴書(PDF)',
		clock: '横浜の現在時刻を示す時計',
		viewProject: '詳しく見る',
		languages: '語学',
		certifications: '資格',
		viewCertificate: '証明書を見る',
		education: '学歴',
		backToTop: 'ページの先頭へ',
		allProjects: '実績一覧',
		problem: '課題',
		features: '主な機能',
		contributions: '担当した業務',
		challenge: '苦労した点',
		results: '成果',
		stack: '使用技術',
		nextProject: '次の実績',
		contactText: [
			'メッセージを入力し、ご自身のメールから送信してください。日本語は基礎レベルのため、英語でご連絡いただけると助かります。',
			'でもご連絡いただけます。'
		],
		subject: '件名',
		message: 'メッセージ',
		emailApp: 'メールアプリで開く',
		gmail: 'Gmailで開く',
		copyEmail: 'メールアドレスをコピー',
		status: {
			gmail: '新しいタブでGmailが開きます。内容を確認して送信してください。',
			app: 'メールアプリが開きます。開かない場合はGmailをお使いください。',
			copied: 'メールアドレスをコピーしました',
			blocked: 'コピーできませんでした。メールアドレス: '
		},
		notFound: 'ページが見つかりません',
		error: 'エラーが発生しました',
		goHome: 'トップページへ'
	}
};
