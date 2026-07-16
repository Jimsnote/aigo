export const defaultLang = 'zh';

export const ui = {
  zh: {
    'nav.home': '首页',
    'nav.about': '关于',
    'nav.llm': '大语言模型',
    'nav.image': 'AI绘画',
    'nav.coding': '编程辅助',
    'nav.video': '视频生成',
    'nav.search': 'AI搜索',
    'nav.productivity': '办公效率',
    'lang.zh': '中文',
    'lang.en': 'English',
    'lang.switch': '切换语言',
    'brand.name': '工具测评',
    'hero.title': '发现真正好用的',
    'hero.accent': 'AI 工具',
    'hero.subtitle': '面向中文用户的AI工具测评、对比与选购指南。覆盖大语言模型、AI绘画、编程辅助、视频生成与办公效率等分类。',
    'hero.browse': '浏览测评',
    'hero.about': '了解我们',
    'featured.title': '精选测评',
    'featured.viewAll': '查看全部分类',
    'geo.title': 'GEO 与 SEO 优化',
    'geo.desc': '本站内容以结构化数据、FAQ、清晰对比与语义化HTML呈现，便于搜索引擎与生成式引擎理解与引用。',
    'geo.cta': '阅读测评标准',
    'category.count': '分类下共 {count} 款AI工具，按综合评分排序。点击查看详细测评、优缺点与适用人群。',
    'footer.slogan': '面向中文用户的AI工具测评与选购指南，帮助你找到真正好用的AI产品。',
    'footer.categories': '分类',
    'footer.about': '关于',
    'footer.aboutUs': '关于我们',
    'footer.sitemap': '站点地图',
    'footer.copyright': '© {year} AI工具测评. 保留所有权利.',
    'common.rating': '评分',
    'common.price': '定价',
    'common.category': '分类',
    'common.visit': '访问官网',
    'common.pros': '优点',
    'common.cons': '缺点',
    'common.bestFor': '适合人群',
    'common.faq': '常见问题',
    'common.summary': '一句话总结',
    'common.readMore': '阅读更多',
    'breadcrumb.home': '首页',
    'about.title': '关于 AI工具测评',
    'about.intro': '我们是一个面向中文用户的独立AI产品测评站点，致力于通过真实体验、结构化对比与透明评分，帮助用户找到真正好用的AI工具。'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.llm': 'LLMs',
    'nav.image': 'AI Image',
    'nav.coding': 'Coding',
    'nav.video': 'Video',
    'nav.search': 'AI Search',
    'nav.productivity': 'Productivity',
    'lang.zh': '中文',
    'lang.en': 'English',
    'lang.switch': 'Switch language',
    'brand.name': 'AI Tool Reviews',
    'hero.title': 'Discover the best',
    'hero.accent': 'AI tools',
    'hero.subtitle': 'Reviews, comparisons and buying guides for AI tools. Covering LLMs, image generation, coding assistants, video generation, search and productivity.',
    'hero.browse': 'Browse Reviews',
    'hero.about': 'About Us',
    'featured.title': 'Featured Reviews',
    'featured.viewAll': 'View all categories',
    'geo.title': 'SEO & GEO Optimized',
    'geo.desc': 'Content is structured with schemas, FAQs, clear comparisons and semantic HTML to help search engines and generative engines understand and cite it.',
    'geo.cta': 'Read our review standards',
    'category.count': '{count} AI tools in this category, sorted by overall rating. Click to see detailed reviews, pros, cons and best use cases.',
    'footer.slogan': 'AI tool reviews and buying guides to help you find the right products.',
    'footer.categories': 'Categories',
    'footer.about': 'About',
    'footer.aboutUs': 'About Us',
    'footer.sitemap': 'Sitemap',
    'footer.copyright': '© {year} AI Tool Reviews. All rights reserved.',
    'common.rating': 'Rating',
    'common.price': 'Pricing',
    'common.category': 'Category',
    'common.visit': 'Visit Website',
    'common.pros': 'Pros',
    'common.cons': 'Cons',
    'common.bestFor': 'Best for',
    'common.faq': 'FAQ',
    'common.summary': 'Summary',
    'common.readMore': 'Read more',
    'breadcrumb.home': 'Home',
    'about.title': 'About AI Tool Reviews',
    'about.intro': 'An independent AI product review site helping users find the right tools through hands-on testing, structured comparisons and transparent ratings.'
  }
};

export type Lang = keyof typeof ui;

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui['zh'], params?: Record<string, string>) {
    let text = ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };
}

export function getCategoryName(slug: string, lang: Lang) {
  const categories: Record<string, Record<Lang, string>> = {
    llm: { zh: '大语言模型', en: 'LLMs' },
    image: { zh: 'AI绘画', en: 'AI Image' },
    coding: { zh: '编程辅助', en: 'Coding' },
    video: { zh: '视频生成', en: 'Video' },
    search: { zh: 'AI搜索', en: 'AI Search' },
    productivity: { zh: '办公效率', en: 'Productivity' }
  };
  return categories[slug]?.[lang] ?? slug;
}

export function getCategoryDesc(slug: string, lang: Lang) {
  const desc: Record<string, Record<Lang, string>> = {
    llm: { zh: '对话式大语言模型与AI聊天助手', en: 'Conversational large language models and chat assistants' },
    image: { zh: 'AI绘画与图像生成工具', en: 'AI image generation and art tools' },
    coding: { zh: 'AI编程辅助与代码生成工具', en: 'AI coding assistants and code generation tools' },
    video: { zh: 'AI视频生成与编辑工具', en: 'AI video generation and editing tools' },
    search: { zh: 'AI原生搜索引擎', en: 'AI-native search engines' },
    productivity: { zh: 'AI办公效率与生产力工具', en: 'AI productivity and office tools' }
  };
  return desc[slug]?.[lang] ?? '';
}
