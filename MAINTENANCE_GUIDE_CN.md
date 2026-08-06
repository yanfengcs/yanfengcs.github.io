# 闫锋科研主页维护教程（GitHub Pages）

这份教程用于维护 `https://yanfengcs.github.io/`。网站是纯静态页面，不需要服务器、数据库、Python环境或付费主机。

## 一、仓库结构

```text
yanfengcs.github.io/
├── index.html                         # 主页文字、论文、经历和链接
├── assets/
│   ├── css/style.css                  # 颜色、字体、排版和移动端样式
│   ├── js/main.js                     # 中英文切换
│   ├── img/feng-yan-profile.jpg       # 个人照片
│   └── files/Feng_Yan_Academic_CV.pdf # 下载版英文简历
├── README.md                          # 仓库简介
├── MAINTENANCE_GUIDE_CN.md            # 本教程
├── robots.txt                         # 搜索引擎规则
├── sitemap.xml                        # 搜索引擎站点地图
└── .nojekyll                          # 告诉GitHub直接发布静态文件
```

## 二、只用浏览器修改主页文字

1. 登录GitHub，打开 `https://github.com/yanfengcs/yanfengcs.github.io`。
2. 点击 `index.html`。
3. 点击右上角铅笔按钮 `Edit this file`。
4. 按 `Ctrl+F` 搜索要修改的旧文字，例如论文题目或 `Under review`。
5. 修改英文和中文两处内容。
6. 点击右上角 `Commit changes...`。
7. Commit message写清楚改了什么，例如 `Update publication status`。
8. 选择 `Commit directly to the main branch`，再点击 `Commit changes`。
9. 等待约1–5分钟，刷新主页查看结果。

如果刷新后仍是旧内容，请按 `Ctrl+F5` 强制刷新浏览器缓存。

## 三、新增一篇论文

在 `index.html` 中搜索：

```html
<div class="publication-list">
```

在现有论文条目之间复制并修改下面模板：

```html
<article>
  <time>2027</time>
  <div>
    <a href="论文DOI或正式页面" target="_blank" rel="noreferrer">
      <h3>Paper Title ↗</h3>
    </a>
    <p>Feng Yan, Coauthor Name · Conference or Journal · Pages</p>
  </div>
  <span class="status published">
    <span class="lang-en">Published</span>
    <span class="lang-zh" hidden>已发表</span>
  </span>
</article>
```

注意事项：

- 已正式发表：链接优先使用DOI或出版社页面。
- 已录用但未上线：状态可写 `Accepted` / `已录用`。
- 审稿中：状态写 `Under review` / `审稿中`，不要谎称已录用。
- 双盲审稿论文：在会议明确允许公开前，不要把题目和作者信息放到主页。
- 不要公开审稿意见、稿件编号、编辑姓名或投稿系统截图。

## 四、把Applied Sciences状态改成已录用

收到正式Acceptance Letter以后再修改。

1. 在 `index.html` 搜索论文标题：

```text
Biomedical Text Mining and Information Extraction
```

2. 将：

```html
<span class="lang-en">Under review</span>
<span class="lang-zh" hidden>审稿中</span>
```

改为：

```html
<span class="lang-en">Accepted</span>
<span class="lang-zh" hidden>已录用</span>
```

3. 正式上线并获得DOI后，把GitHub代码链接改成文章DOI。
4. 可以在作者信息后补充卷号、期号、文章号和年份。

## 五、更新PDF简历

为了保证主页链接不变化，新文件必须继续使用这个名称：

```text
Feng_Yan_Academic_CV.pdf
```

浏览器更新步骤：

1. 打开仓库中的 `assets/files` 文件夹。
2. 点击 `Add file` → `Upload files`。
3. 上传新版 `Feng_Yan_Academic_CV.pdf`。
4. 填写提交说明，例如 `Update academic CV`。
5. 提交到 `main` 分支。
6. 等待几分钟，再点击主页的 `Download CV` 检查。

如果GitHub不允许直接覆盖，可以先打开旧PDF，点击删除按钮提交一次，再上传同名新文件。

## 六、更新个人照片

新照片继续命名为：

```text
feng-yan-profile.jpg
```

上传到：

```text
assets/img/feng-yan-profile.jpg
```

建议：

- 使用清晰正面职业照。
- 建议至少1000像素宽。
- JPG或PNG均可，但如果更换格式，必须同步修改 `index.html` 中的文件名。
- 不要上传身份证、护照、驾驶证原图或包含证件号码的图片。

## 七、修改邮箱、Google Scholar、ORCID或GitHub链接

打开 `index.html`，搜索旧地址并替换。

当前主要链接：

```text
Email:          20210221l@hit.edu.cn
Google Scholar: https://scholar.google.com/citations?user=J7wPHEMAAAAJ&hl=en
ORCID:          https://orcid.org/0009-0009-7118-4576
GitHub:         https://github.com/yanfengcs
ResearchGate:   https://www.researchgate.net/scientific-contributions/Feng-Yan-2322901429
```

修改链接时还要检查页面顶部的JSON-LD结构化数据，确保搜索引擎信息同步更新。

## 八、查看GitHub Pages部署状态

1. 打开仓库。
2. 点击顶部 `Actions`。
3. 查看最新一条 `pages build and deployment`。
4. 绿色对勾表示发布成功。
5. 红色叉号表示失败，点击失败记录查看具体步骤。

也可以进入：

```text
Settings → Pages
```

确认显示：

```text
Your site is live at https://yanfengcs.github.io/
```

## 九、常见问题

### 1. 打开网址显示404

检查：

- 仓库是否准确命名为 `yanfengcs.github.io`。
- 仓库是否为Public。
- `Settings → Pages`是否选择从 `main` 分支发布。
- 根目录是否存在 `index.html`。

### 2. 修改后主页没有变化

- 等待1–5分钟。
- 查看Actions是否构建成功。
- 按 `Ctrl+F5` 强制刷新。
- 使用无痕窗口打开主页。

### 3. 照片或PDF打不开

- 文件名大小写必须完全一致。
- 路径中不要使用中文、空格或括号。
- 确认文件上传到了正确文件夹。

### 4. 中英文切换无效

检查 `assets/js/main.js` 是否存在，并确认 `index.html` 底部仍有：

```html
<script src="assets/js/main.js"></script>
```

## 十、推荐维护节奏

- 论文正式录用或上线：立即更新。
- Google Scholar新增记录：一周内核对主页。
- 简历：每学期检查一次。
- 研究方向和个人简介：每6个月检查一次。
- GitHub仓库链接：每次更名或迁移后立即检查。
- 每次投稿前：测试主页、邮箱、CV和所有论文链接是否正常。

## 十一、隐私和学术规范

公开主页不要包含：

- 身份证号、驾驶证号或证件扫描件
- 手机号和家庭住址
- 出生日期和政治面貌
- 投稿系统密码、Token和邮箱验证码
- 双盲评审中的匿名论文作者信息
- 未获授权的数据集、审稿意见或合作者隐私信息

主页应只展示经过核实的论文状态。`Submitted`、`Under review`、`Accepted`和`Published`必须严格区分。
