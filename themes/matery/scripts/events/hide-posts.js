'use strict';

// 作品集帖子（front-matter 带 hide: true）：
// 1. 独立页面正常生成（post 生成器改用 all_posts，见 random_cover.js）
// 2. 不出现在首页 / 归档 / 标签（locals.posts 排除 hide）
// 3. 作品集页面通过 locals.portfolio_posts 单独渲染

hexo.extend.filter.register('before_generate', function () {
  const self = this;
  const db = this.database;
  const locals = this.locals;
  const config = this.config;

  const baseQuery = () => {
    const query = {};
    if (!config.future) query.date = { $lte: Date.now() };
    if (!self._showDrafts()) query.published = true;
    return query;
  };

  // 常规文章流：排除 hide 帖子（首页 / 归档 / 标签索引）
  locals.set('posts', () => {
    const query = baseQuery();
    query.hide = { $ne: true };
    return db.model('Post').find(query);
  });

  // 全部帖子（含 hide），供 post 生成器（random_cover.js）生成独立页面
  locals.set('all_posts', () => db.model('Post').find(baseQuery()));

  // 作品集帖子（hide: true），供 /portfolio/ 页面
  locals.set('portfolio_posts', () => {
    const query = baseQuery();
    query.hide = true;
    return db.model('Post').find(query);
  });
});
