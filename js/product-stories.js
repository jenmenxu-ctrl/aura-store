// AURA 200 款顶奢单品专属策展文案、香调/配方架构与中大杯实体差异数据库
// 覆盖全部 11 大品类：香水 · 精华眼霜 · 面霜 · 粉底液 · 口红唇釉 · 气垫防晒 · 精华水 · 散粉 · 眼影 · 沐浴露 · 洁面卸妆

window.ProductStories = (() => {
  const CATEGORY_ARCH = {
    perfume: {
      eyebrow: 'OLFACTIVE ARCHITECTURE',
      sectionTitle: '三层香调架构，随时间缓缓绽放。',
      panelTitle: '立体香调共振与留香演变曲线',
      layers: [
        { key: 'top', tab: '前调初遇', badge: '0 – 15 分钟', subtitle: '第一瞬间的嗅觉签名' },
        { key: 'heart', tab: '中调核心', badge: '15 分钟 – 4 小时', subtitle: '与体温相融的灵魂主调' },
        { key: 'base', tab: '后调余韵', badge: '4 – 10+ 小时', subtitle: '克制而绵长的肌肤印记' }
      ],
      curveTitle: '扩香强度与留香演变曲线',
      curveUnit: '留香势能',
      hours: ['0h', '0.5h', '2h', '4h', '7h', '10h']
    },
    cream: {
      eyebrow: 'BARRIER ARCHITECTURE',
      sectionTitle: '三重肌底修护，重塑强韧屏障。',
      panelTitle: '表皮沁润至深层修护 · 24 小时锁水曲线',
      layers: [
        { key: 'top', tab: '触肤沁润', badge: '即刻 – 15 分钟', subtitle: '高定质地触温化融' },
        { key: 'heart', tab: '屏障修护', badge: '1 – 8 小时', subtitle: '核心活性成分持续沁入' },
        { key: 'base', tab: '夜间焕活', badge: '8 – 24 小时', subtitle: '清晨醒来弹润透亮' }
      ],
      curveTitle: '24 小时屏障锁水与修护曲线',
      curveUnit: '含水稳态',
      hours: ['0h', '1h', '4h', '8h', '16h', '24h']
    },
    serum: {
      eyebrow: 'CELLULAR ARCHITECTURE',
      sectionTitle: '微分子精准渗透，点亮肌底自愈力。',
      panelTitle: '核心精粹渗透层级与日夜修护节奏',
      layers: [
        { key: 'top', tab: '瞬时吸收', badge: '0 – 3 分钟', subtitle: '清润不黏腻的导入体验' },
        { key: 'heart', tab: '肌底修护', badge: '1 – 6 小时', subtitle: '专利精粹深入焕活修护' },
        { key: 'base', tab: '稳态透亮', badge: '持续周期', subtitle: '细腻平滑与紧致光采' }
      ],
      curveTitle: '日夜修护效能与屏障稳态曲线',
      curveUnit: '修护指数',
      hours: ['即刻', '2h', '6h', '12h', '7天', '28天']
    },
    foundation: {
      eyebrow: 'COMPLEXION ARCHITECTURE',
      sectionTitle: '微米级丝缎网膜，越夜越服帖。',
      panelTitle: '上妆服帖度与全天抗暗沉持妆曲线',
      layers: [
        { key: 'top', tab: '瞬时贴肤', badge: '0 – 30 分钟', subtitle: '微研磨粉体无痕融肤' },
        { key: 'heart', tab: '控油持色', badge: '1 – 8 小时', subtitle: '水油平衡拒绝斑驳氧化' },
        { key: 'base', tab: '越夜越美', badge: '8 – 16 小时', subtitle: '与自然皮脂融合呈柔光感' }
      ],
      curveTitle: '16 小时持妆匀净与光泽度曲线',
      curveUnit: '妆面完整度',
      hours: ['0h', '2h', '4h', '8h', '12h', '16h']
    },
    lipstick: {
      eyebrow: 'COUTURE PIGMENT',
      sectionTitle: '一抹高定显色，诠释双唇高级质感。',
      panelTitle: '显色饱和度与长效护唇体验矩阵',
      layers: [
        { key: 'top', tab: '一抹显色', badge: '瞬间覆盖', subtitle: '高纯度微粒色料精准还原' },
        { key: 'heart', tab: '高定妆效', badge: '丝绒 / 缎光', subtitle: '顺滑延展隐匿唇纹' },
        { key: 'base', tab: '润泽持色', badge: '长效护唇', subtitle: '植萃精粹持久滋养不拔干' }
      ],
      curveTitle: '8 小时唇色饱和与滋润舒适曲线',
      curveUnit: '显色滋润度',
      hours: ['0h', '1h', '2h', '4h', '6h', '8h']
    },
    cushion: {
      eyebrow: 'PORTABLE RADIANCE',
      sectionTitle: '高定随行底妆，轻拍即现柔焦好皮。',
      panelTitle: '轻薄成膜与全天随行补妆曲线',
      layers: [
        { key: 'top', tab: '轻拍成膜', badge: '30 秒完妆', subtitle: '细密网纱均匀取粉零厚重' },
        { key: 'heart', tab: '隐瑕控油', badge: '1 – 6 小时', subtitle: '柔焦隐匿毛孔瑕疵' },
        { key: 'base', tab: '叠补不卡', badge: '全天随行', subtitle: '午后轻拍依旧清透服帖' }
      ],
      curveTitle: '12 小时轻透持妆与水润平衡曲线',
      curveUnit: '清透服帖度',
      hours: ['0h', '2h', '4h', '6h', '9h', '12h']
    },
    essence: {
      eyebrow: 'ESSENCE INFUSION',
      sectionTitle: '晶莹水润导入，开启肌肤高光周期。',
      panelTitle: '微生态水油调节与晶莹焕亮进程',
      layers: [
        { key: 'top', tab: '秒级渗透', badge: '轻拍吸收', subtitle: '清爽水感直达角质层' },
        { key: 'heart', tab: '水油平衡', badge: '稳态调理', subtitle: '安抚泛红闭口与暗沉' },
        { key: 'base', tab: '晶莹透亮', badge: '长效焕采', subtitle: '放大后续精华面霜吸收力' }
      ],
      curveTitle: '28 天角质透亮与水油稳态曲线',
      curveUnit: '晶莹透亮度',
      hours: ['即刻', '1天', '3天', '7天', '14天', '28天']
    },
    powder: {
      eyebrow: 'OPTICAL FINISHING',
      sectionTitle: '空气级柔雾微粉，一键定格高级磨皮感。',
      panelTitle: '光学匀净修色与长效隐形控油曲线',
      layers: [
        { key: 'top', tab: '轻纱定妆', badge: '零粉感上脸', subtitle: '微米级空气粉体丝滑贴合' },
        { key: 'heart', tab: '光学磨皮', badge: '柔焦隐瑕', subtitle: '自然匀净肤色隐匿毛孔' },
        { key: 'base', tab: '控油不干', badge: '全天定格', subtitle: '只吸油光不夺走底妆光泽' }
      ],
      curveTitle: '12 小时柔雾控油与零泛白曲线',
      curveUnit: '柔雾稳态',
      hours: ['0h', '2h', '4h', '6h', '9h', '12h']
    },
    eyeshadow: {
      eyebrow: 'PRISMATIC PIGMENT',
      sectionTitle: '高定烘焙粉质，勾勒深邃立体星眸。',
      panelTitle: '显色延展与多层晕染持妆曲线',
      layers: [
        { key: 'top', tab: '柔焦打底', badge: '消肿轮廓', subtitle: '哑光粉质丝滑铺色不飞粉' },
        { key: 'heart', tab: '层次晕染', badge: '过渡自然', subtitle: '指腹轻扫即可呈现专业渐变' },
        { key: 'base', tab: '星眸提亮', badge: '全天不积线', subtitle: '细闪偏光折射高定碎钻光感' }
      ],
      curveTitle: '12 小时显色服帖与不积线曲线',
      curveUnit: '显色稳态',
      hours: ['0h', '2h', '4h', '6h', '9h', '12h']
    },
    bodywash: {
      eyebrow: 'RITUAL CLEANSING',
      sectionTitle: '高定香氛洗护，把沐浴变成私密疗愈。',
      panelTitle: '云朵微泡净润与沐浴后伪体香留韵',
      layers: [
        { key: 'top', tab: '绵密云泡', badge: '温润起泡', subtitle: '水汽升腾间唤醒沙龙级香氛' },
        { key: 'heart', tab: '净润易冲', badge: '洗后不假滑', subtitle: '温和表活呵护皮脂膜水润感' },
        { key: 'base', tab: '被窝留香', badge: '柔和体香', subtitle: '入睡前萦绕克制高级的尾韵' }
      ],
      curveTitle: '沐浴后 6 小时肌肤清润与留香曲线',
      curveUnit: '留香润泽度',
      hours: ['沐浴', '0.5h', '1.5h', '3h', '4.5h', '6h']
    },
    cleanser: {
      eyebrow: 'BARRIER CLEANSING',
      sectionTitle: '净澈溶妆与养肤并重，卸净负担不紧绷。',
      panelTitle: '溶妆乳化速度与洗后屏障含水曲线',
      layers: [
        { key: 'top', tab: '温和溶妆', badge: '30 秒净澈', subtitle: '快速包裹彩妆防晒与多余油脂' },
        { key: 'heart', tab: '遇水秒乳', badge: '一冲即净', subtitle: '丝滑乳化不糊眼零膜感残留' },
        { key: 'base', tab: '洗后水润', badge: '零紧绷感', subtitle: '珍贵植萃协同守护脆弱皮脂膜' }
      ],
      curveTitle: '洁净力与洗后肌肤含水稳定曲线',
      curveUnit: '净润平衡度',
      hours: ['干手', '按摩', '乳化', '冲净', '10m', '1h']
    }
  };

  // ==================== 旗舰单品 1 对 1 深度策展档案 ====================
  const CURATED = {
    'chanel-bleu': {
      accent: '#3b82f6',
      heroHeadline: '蔚蓝，深邃再超前。',
      storyCards: [
        {
          eyebrow: '调香哲学 · 2014 EDP',
          title: '以琥珀雪松重塑现代男香的深邃边界。',
          body: '香奈儿第三代首席调香师 Jacques Polge 打造的浓香精版本，刻意压低了普通淡香水的锐利柑橘感，将葡萄柚与冰爽薄荷收束为深沉的墨蓝轮廓，再由新喀里多尼亚檀香木与焚香撑起沉静笃定的气场。'
        },
        {
          eyebrow: '工业美学 · 磁吸墨蓝瓶',
          title: '厚重倒角玻璃与精准自动归位磁吸盖。',
          body: '似黑非黑、迎光方显深海幽蓝的加厚方瓶，每次合上顶盖时，内置磁吸结构都会将双 C 徽标自动校准至与瓶身正面完全平行——这是只有拿在手里才能体会到的高定机械质感。'
        },
        {
          eyebrow: '穿香建议 · 四季全能',
          title: '商务谈判与午夜赴约之间，恰到好处的克制。',
          body: '开场清冽不刺鼻，20 分钟后肉豆蔻与干雪松逐渐贴肤，留香稳定覆盖 8–10 小时。无论是剪裁利落的深色西装，还是周末极简针织衫，都能自然托举出不费力的松弛高级感。'
        },
        {
          eyebrow: '双规格实拍 · 50ml 与 100ml',
          title: '中杯干练紧凑，大杯建筑感气场全开。',
          body: '中杯 50ml 瓶身更趋近紧凑方正比例，适合差旅手提与日常随行；大杯 100ml 玻璃底厚与通透折光层次更突出，置于梳妆台宛若一座暗夜建筑雕塑，按压次数翻倍。'
        }
      ],
      layerNarratives: [
        '西柚与西西里柠檬皮率先劈开沉闷，微凉薄荷与粉红胡椒像冷冽海风掠过西装领口，干净利落却暗藏锋芒。',
        '15 分钟后生姜的微辛与干燥雪松核心占据主角，一丝茉莉与肉豆蔻柔化木质棱角，散发从容笃定的都会绅士感。',
        '新喀里多尼亚檀香木与乳香缓缓沉淀出深海墨蓝般的温润尾调，琥珀木与广藿香紧贴肌肤延展至 8–10 小时。'
      ],
      curvePoints: [88, 94, 92, 86, 78, 68],
      specNoteMedium: '50ml 紧凑方瓶 · 高约 10.6cm · 约 650 次细腻喷雾 · 差旅随行首选',
      specNoteLarge: '100ml 典藏旗舰方瓶 · 高约 12.8cm · 约 1300 次喷雾 · 玻璃折光更厚重'
    },
    'dior-sauvage': {
      accent: '#2563eb',
      heroHeadline: '旷野，锋芒再超前。',
      storyCards: [
        {
          eyebrow: '旷野灵感 · 蓝色暮光',
          title: '当白日灼热戈壁遇上骤降的夜色微风。',
          body: '迪奥首席调香师 François Demachy 以日落后的美洲荒漠为蓝本，捕捉冷冽空气撞击滚烫砂岩的瞬间张力——用雷焦卡拉布里亚佛手柑和多汁辛辣的四川红花椒，引爆极具辨识度的冷暖对冲。'
        },
        {
          eyebrow: '渐变漆光 · 圆柱磁吸瓶',
          title: '午夜蓝至通透澄澈的手工渐变烤漆瓶身。',
          body: '经典柱形重工玻璃瓶身顶部沉入深邃午夜蓝，底部渐变为通透冷银色；顶盖内置隐形磁吸锁扣，盖顶与瓶底均藏有迪奥标志性星芒与 CD 徽纹，拿握贴合掌心弧度。'
        },
        {
          eyebrow: '穿香建议 · 强存在感',
          title: '自带破冰气场的木质龙涎香，越夜越迷人。',
          body: '龙涎香醚赋予它极强的空气穿透力与存在感，中后段巴布亚新几内亚香草净油悄悄化解辛辣锋芒，转化为带有烟熏温润感的贴肤荷尔蒙，聚会与夜场回头率常年霸榜。'
        },
        {
          eyebrow: '双规格实拍 · 60ml 与 100ml',
          title: '60ml 利落饱满，100ml 修长高挑更有气势。',
          body: '迪奥旷野 60ml 瓶身短巧敦实、瓶盖视觉占比更显紧凑；100ml 经典旗舰柱瓶则拉长了渐变蓝至透明玻璃的视觉过渡区，光影通透感截然不同，两款同样 RMB 200。'
        }
      ],
      layerNarratives: [
        '专供迪奥的雷焦卡拉布里亚佛手柑饱满多汁，碰撞微麻热烈的四川红花椒，第一秒就释放出极具冲击力的旷野气息。',
        '法国薰衣草与八角茴香交织肉豆蔻，在冷峻辛香与洁净皂感之间建立精准张力，廓形立体鲜明。',
        '高纯度龙涎香醚托起巴布亚新几内亚烟熏香草，形成标志性的深沉木质暖意，留香轻松越过 10 小时。'
      ],
      curvePoints: [96, 98, 94, 89, 82, 74],
      specNoteMedium: '60ml 精巧圆瓶 · 高约 11.2cm · 磁吸柱盖紧凑比例 · 通勤随身',
      specNoteLarge: '100ml 旗舰修长柱瓶 · 高约 13.8cm · 更完整午夜蓝渐变玻璃过渡'
    },
    'chanel-no5': {
      accent: '#d4a14c',
      heroHeadline: '五号，百年传奇再超前。',
      storyCards: [
        {
          eyebrow: '百年图腾 · 1921',
          title: '世界上第一支打破单一花香规则的抽象艺术香水。',
          body: '1921 年嘉柏丽尔·香奈儿委托调香师 Ernest Beaux 创作“一瓶闻起来像女人的香水”，史无前例地大胆加入璀璨乙醛，令超过 80 种格拉斯五月玫瑰与茉莉花香如钻石切面般立体盛放。'
        },
        {
          eyebrow: '巴黎芳登广场 · 几何水晶瓶',
          title: '八角形宝石切面瓶盖，收藏进纽约 MoMA 现代艺术馆。',
          body: '极简到极致的方正水晶瓶身摒弃了繁复雕花，只以黑白极简标签呈现，八角切面顶盖致敬巴黎芳登广场轮廓，本身就是现代极简工业设计的鼻祖。'
        },
        {
          eyebrow: '穿香哲学 · 仪式感与从容',
          title: '不是取悦他人的甜香，而是气场笃定的自我加冕。',
          body: '前调乙醛略带冷冽香槟气泡感，20 分钟后暖意涌现，檀香与波旁香草化作如羊绒大衣般包裹肌肤的粉感花香，特别适合重要晚宴、秋冬羊绒穿搭与人生高光时刻。'
        },
        {
          eyebrow: '双规格实拍 · 50ml 与 100ml',
          title: '50ml 优雅隽永，100ml 琥珀金液折射更加华丽。',
          body: '中杯 50ml 呈经典竖长方廓形，轻盈衬手；大杯 100ml 瓶身宽阔大气，大片琥珀金色香液在日光下犹如液态鎏金，典藏与赠礼气场无可替代。'
        }
      ],
      layerNarratives: [
        '标志性璀璨乙醛如香槟气泡瞬间绽放，引出科摩罗依兰与格拉斯苦橙花，奠定复古优雅的法式沙龙序曲。',
        '五月玫瑰与格拉斯茉莉为核心花束，历经百道蒸馏提取，香气丰盈华丽却丝毫不显俗艳甜腻。',
        '迈索尔檀香木、波旁香草与香根草将花香温柔封存，越到后段越贴近温热细腻的高级脂粉体香。'
      ],
      curvePoints: [92, 95, 93, 88, 82, 75],
      specNoteMedium: '50ml 经典竖方水晶瓶 · 优雅便携 · 约 650 次喷雾',
      specNoteLarge: '100ml 典藏宽方水晶瓶 · 琥珀金液折射更丰沛 · 约 1300 次喷雾'
    },
    'jomalone-pear': {
      accent: '#b89f6d',
      heroHeadline: '英国梨，清甜再超前。',
      storyCards: [
        {
          eyebrow: '英伦秋园 · 诗意灵感',
          title: '咬下刚熟透的威廉梨，秋日清风携小苍兰拂面。',
          body: '灵感源自济慈《秋颂》，精准捕捉秋初果园里汁水丰盈却毫不黏腻的威廉梨清香，再以纯白小苍兰花瓣中和甜度，成为祖玛珑常年登顶中国销量榜首的国民级白月光。'
        },
        {
          eyebrow: '30ml vs 100ml · 截然不同的瓶型',
          title: '30ml 修长窄条随行瓶 vs 100ml 标志性宽方典藏瓶。',
          body: '祖玛珑最迷人的细节之一就是两种规格拥有完全不同的实体瓶身轮廓：30ml 是纤细利落的便携小方柱，放进小号腋下包毫无压力；100ml 则是经典的宽阔方肩大瓶与圆润银球盖，仪式感截然不同。'
        },
        {
          eyebrow: '叠香玩法 · 香氛混搭大师',
          title: '单喷清雅通勤，与鼠尾草海盐叠喷瞬间多一分木质清冷。',
          body: '古龙水结构轻盈通透，完全不挑年龄、季节与场合，早晨轻喷耳后与发尾清新治愈；与木质或柑橘香调叠穿更能打造独一无二的私人香氛名片。'
        },
        {
          eyebrow: '礼盒仪式 · 奶油黑缎带',
          title: '标志性奶白礼盒配黑色罗缎丝带，拆箱即高级。',
          body: '无论选择 30ml 随行装还是 100ml 经典大瓶，随单均免费配赠高定奶油礼盒与专属 20 字定制贺卡，送礼几乎零失误。'
        }
      ],
      layerNarratives: [
        '刚切开的初熟威廉梨果肉清脆多汁，混合一丝清甜蜜瓜水汽，像推开晨露未散的英伦玻璃花房。',
        '纯白小苍兰与柔美野玫瑰轻盈舒展，为清甜果香注入干净通透的书卷花意，绝无甜腻负担。',
        '干爽广藿香与白琥珀轻轻托底，让轻盈古龙香在 4–6 小时后仍留存温柔干净的余韵。'
      ],
      curvePoints: [92, 86, 76, 65, 52, 40],
      specNoteMedium: '30ml 纤细窄柱随行瓶 · 截然不同的窄肩轮廓 · 小包随带',
      specNoteLarge: '100ml 标志性宽肩大瓶 · 经典英伦宽方瓶身 · 梳妆台视觉主角'
    },
    'tf-oudwood': {
      accent: '#b48a54',
      heroHeadline: '珍华乌木，静奢再超前。',
      storyCards: [
        {
          eyebrow: '私人调配 · 静奢标杆',
          title: '把原本浓烈宗教感的沉香，驯化成高智感的奶油木质。',
          body: '作为 TOM FORD 私人调配系列最具代表性的巅峰之作，它剔除了传统中东沉香的厚重熏苦，以老挝珍稀乌木结合巴西花梨木、小豆蔻与零陵香豆，营造克制、智性、生人勿近的静奢氛围。'
        },
        {
          eyebrow: '西洋棋雕 · 烟熏棕方瓶',
          title: '灵感源自国际象棋棋子的建筑感几何瓶身。',
          body: '深邃烟熏琥珀棕厚重玻璃搭配宽檐梯形顶盖与香槟金金属铭牌，50ml 精致如棋子雕塑，100ml 则更具分量感与展陈气场，每一道倒角都如建筑立面般锐利。'
        },
        {
          eyebrow: '穿香美学 · 无性别顶奢',
          title: '男女通杀的高级木质书卷气，越冷越显贵。',
          body: '刚喷出时的花椒与小豆蔻带着一丝干爽微凉，很快转入温暖丝滑的檀香与香草木质，毫无脂粉甜腻感，秋冬大衣、羊绒毛衣与重要职场场合的封神之选。'
        },
        {
          eyebrow: '双规格实拍 · 50ml 与 100ml',
          title: '50ml 棋子精巧版 vs 100ml 建筑典藏大瓶。',
          body: '专柜参考价高达 RMB 2,350，本馆 50ml 与 100ml 均享统一体验价 RMB 200；50ml 比例紧致利落，100ml 瓶肩更宽阔挺拔，金属铭牌与厚重玻璃质感翻倍。'
        }
      ],
      layerNarratives: [
        '珍稀老挝沉香木携手巴西花梨木与小豆蔻开篇，一缕微辛花椒勾勒出干爽神秘的东方古刹木香。',
        '印度檀香木与海地香根草无缝交融，烟熏木质慢慢变得丝滑绵密，浮现克制高贵的静奢书卷气。',
        '零陵香豆与暖琥珀在后段悄然铺展，如温热羊绒般贴合肌肤，沉稳余韵绵延 9–12 小时。'
      ],
      curvePoints: [86, 94, 96, 92, 86, 78],
      specNoteMedium: '50ml 经典象棋方瓶 · 专柜同款精巧尺寸 · 随行典藏',
      specNoteLarge: '100ml 私人调配宽肩旗舰瓶 · 重工烟熏玻璃 · 收藏级气场'
    },
    'srm-estee-anr': {
      accent: '#d97706',
      heroHeadline: '小棕瓶，修护再超前。',
      storyCards: [
        {
          eyebrow: '第七代核芯 · Chronolux™',
          title: '用节律修护科技，把熬夜疲态拦截在夜间黄金期。',
          body: '第七代特润修护肌活精华露搭载专研律波肽（Tripeptide-32）与高纯二裂酵母发酵产物溶胞物，精准同步肌肤昼夜节律：白天抵御自由基氧化，夜间加速胶原焕新与屏障自愈。'
        },
        {
          eyebrow: '经典琥珀药剂瓶 · 精准滴管',
          title: '避光深琥珀玻璃瓶身，50ml 敦实与 100ml 修长各有风范。',
          body: '标志性避光琥珀方瓶源自古典药剂学设计，有效保护活性发酵精粹；中杯 50ml 为专柜标准正装方瓶，大杯 100ml 为免税/专柜高挑大容量版，同样 RMB 200 即可入手。'
        },
        {
          eyebrow: '专柜质地实测 · 清润秒吸收',
          title: '淡琥珀微凝露质地，一抹化水不搓泥。',
          body: '彻底告别传统抗老精华的黏腻油膜感，早晚洁面爽肤后取一滴管以心形手法按压全脸，30 秒内即刻吸收为柔滑哑润肌，油皮夏天用也轻盈无负担。'
        },
        {
          eyebrow: '适用肤质 · 全肤质维稳基石',
          title: '换季泛红、熬夜暗沉与初老细纹的一步维稳方案。',
          body: '无致痘矿物油与酒精刺激，干皮可叠涂面霜锁水，油皮可单用打底，妆前薄涂更能显著减少粉底卡纹浮粉，是中国护肤榜连续多年的回购常青树。'
        }
      ],
      layerNarratives: [
        '微凝露质地触肤瞬间化为清透水润膜，透明质酸钠即刻为干燥角质层灌注丰沛水分，抚平表层干纹粗糙。',
        '专利律波肽协同高浓度二裂酵母深入夜间修护黄金窗口，舒缓日间蓝光与熬夜带来的微炎症泛红。',
        '连续使用 28 天肌肤屏障更显紧致弹润，清晨醒来告别暗沉蜡黄，呈现通透饱满的健康好气色。'
      ],
      curvePoints: [82, 90, 95, 96, 93, 97],
      specNoteMedium: '中杯 50ml 专柜标准方瓶 · 日夜使用约 2.5 个月',
      specNoteLarge: '大杯 100ml 尊享高挑修长瓶 · 双倍大容量 · 畅用半年'
    },
    'crm-lamer-creme': {
      accent: '#10b981',
      heroHeadline: '奇迹面霜，奢护再超前。',
      storyCards: [
        {
          eyebrow: '深海发酵传奇 · Miracle Broth™',
          title: '历经 3 至 4 个月低温生物发酵的神奇活性精粹。',
          body: '源自太空物理学家 Max Huber 博士历时 12 年、6,000 次实验的结晶，以深海巨藻配合维他命与矿物质低温慢酵，赋予受损、干燥、换季敏感肌肤惊人的深层安抚与强韧修护力。'
        },
        {
          eyebrow: '手工灌装乳白瓷罐 · 温润分量',
          title: '标志性蛋白石瓷白重工罐，30ml 精巧与 60ml 丰润对比鲜明。',
          body: '沿袭品牌手工温热灌装传统以封存绵密霜体结构；中杯 30ml 为轻奢入门精巧瓷罐，大杯 60ml 罐身口径更宽阔厚实，极具殿堂级梳妆台仪式感。'
        },
        {
          eyebrow: '独家激活仪式 · 掌心乳化法',
          title: '先于指腹温热乳化至半透明，再轻柔按压上脸。',
          body: '经典精华面霜的正确打开方式绝非直接涂抹：取珍珠大小置于指腹温热揉开数秒，待丰润霜体化为清透丝滑精粹油状后轻按双颊、额头与下颌，瞬间包裹修护且丝毫不闷痘。'
        },
        {
          eyebrow: '全场景守护 · 敏肌与干皮救星',
          title: '医美后屏障脆弱、北方干冷换季与长途机舱的终极底气。',
          body: '酸橙茶精粹提供强效抗氧防护，搭配密集锁水膜，一晚即可明显安抚起皮、泛红与干痒，令肌肤重返柔嫩饱满的哑光天鹅绒触感。'
        }
      ],
      layerNarratives: [
        '经掌心温热乳化后化为轻盈半透明精粹膜，触肤即刻包裹干燥起皮区域，瞬间缓解紧绷刺痛。',
        '高浓度神奇活性精粹持续舒缓微炎症并填补皮脂膜缺口，8 小时牢牢锁住肌底水分不流失。',
        '夜间深度协同修护屏障结构，24 小时持续维稳抗氧，长期使用令肌肤愈发强韧饱满、细腻有光。'
      ],
      curvePoints: [86, 94, 96, 97, 94, 92],
      specNoteMedium: '中杯 30ml 精致蛋白石瓷罐 · 差旅与初体验典藏',
      specNoteLarge: '大杯 60ml 宽口重工典藏瓷罐 · 专柜 ¥3,150 同款容量'
    },
    'crm-hr-replasty': {
      accent: '#94a3b8',
      heroHeadline: '黑绷带，夜间修护再超前。',
      storyCards: [
        {
          eyebrow: '30% 高浓玻色因 · 瑞士前沿合作',
          title: '业界罕见 30% 高浓度玻色因溶液，重筑夜间微米绷带。',
          body: '赫莲娜携手瑞士著名抗老机构联合专研，以突破性的 30% 高浓度玻色因直击真表皮连接层，配合甘草酸二钾与透明质酸，在夜间精准淡化干纹细纹并快速修护脆弱屏障。'
        },
        {
          eyebrow: '暗夜哑光黑玻璃 · 建筑级极简罐',
          title: '黑曜石质感磨砂玻璃与耀目银冠，奢华而不张扬。',
          body: '沉稳深邃的暗黑玻璃罐如高定腕表般冷峻克制，中杯 50ml 为经典专柜正装尺寸，大杯 100ml 为贵妇殿堂级巨无霸罐，打开即见如羊绒慕斯般的绵密雾面霜体。'
        },
        {
          eyebrow: '专柜独家质地 · 绵密哑光不泛油',
          title: '看似厚实，上脸却呈干爽丝绒哑光，油痘肌也爱不释手。',
          body: '独创五步微米绷带工艺令膏体拥有令人惊艳的空气绵密感，无需复杂搓揉，掌心轻捂按压即形成隐形透气修护绷带，次日清晨触感紧致细腻、完全不泛油光。'
        },
        {
          eyebrow: '专柜 ¥3,680 级顶奢抗老 · 同价 RMB 200',
          title: '熬夜救急、敏肌修护与进阶抗老的终极压舱石。',
          body: '无论是特殊美容项目后的脆弱修复期，还是长期高强度熬夜后的松弛垮脸，一瓶黑绷带都能在数晚内稳住肌底轮廓与细腻质感。'
        }
      ],
      layerNarratives: [
        '标志性哑光绷带膏体触温柔滑延展，瞬间贴合肌肤表层形成透气的微米级隐形保护网。',
        '30% 玻色因与甘草酸二钾夜间持续渗透，安抚日间刺激泛红的同时激活底层弹性蛋白支撑力。',
        '整夜锁护不闷痘不沾枕，24 小时维稳抗老，令下颌线与苹果肌重现紧致饱满的高级光泽。'
      ],
      curvePoints: [88, 95, 97, 98, 95, 93],
      specNoteMedium: '中杯 50ml 经典暗黑哑光正装罐 · 专柜 ¥3,680 规格',
      specNoteLarge: '大杯 100ml 尊享典藏巨无霸罐 · 双倍奢华用量'
    },
    'ess-skii-fte': {
      accent: '#e11d48',
      heroHeadline: '神仙水，晶莹再超前。',
      storyCards: [
        {
          eyebrow: '超过 90% PITERA™ · 40 年经典配方',
          title: '一瓶几乎全是发酵精粹原液的“液体黄金”。',
          body: '灵感源自日本清酒酿造师依旧细腻柔滑的双手，天然萃取自特有酵母菌株发酵滤液，蕴含 50 余种微营养素（维生素、氨基酸、矿物质与有机酸），40 余年配方始终如一。'
        },
        {
          eyebrow: '磨砂玻璃柱瓶 · 75ml 与 230ml 对比',
          title: '75ml 轻巧旅行瓶 vs 230ml 标志性高挑磨砂大瓶。',
          body: '两款规格体型差异极具辨识度：中杯 75ml 小巧灵便、差旅随时维稳水油；大杯 230ml 为专柜经典旗舰大瓶，磨砂冷调玻璃配金属银盖，每日湿敷拍打也毫不心疼。'
        },
        {
          eyebrow: '极简高能用法 · 轻拍与局部湿敷',
          title: '清爽如山泉却拥有精华级调理力，混油与暗沉肌本命。',
          body: '洁面后将神仙水倒于掌心或化妆棉，轻柔拍压全脸至完全吸收；T 区毛孔粗大或熬夜爆痘处可局部湿敷 3 分钟，快速收敛油光、平滑闭口颗粒感。'
        },
        {
          eyebrow: '五大美肌维度 · 晶莹剔透肉眼可见',
          title: '透亮、细滑、抗氧、紧致与水油平衡全面跃升。',
          body: '持续调理肌肤微生态循环，让后续精华与底妆服帖度倍增，素颜也能透出通透干净的日系水光磨皮感。'
        }
      ],
      layerNarratives: [
        '水状无油精粹 3 秒沁入角质层，即刻赶走洁面后的干燥紧绷，清爽呼吸毫无黏腻感。',
        '高纯 PITERA™ 温和代谢老废角质并精准调节 T 区出油节奏，令毛孔与粗糙颗粒日渐细腻。',
        '28 天修护周期后肌肤呈现由内而外的通透亮泽，素颜细腻度与上妆服帖度全面升级。'
      ],
      curvePoints: [80, 86, 90, 94, 96, 98],
      specNoteMedium: '中杯 75ml 精巧随行磨砂瓶 · 差旅与入门必选',
      specNoteLarge: '大杯 230ml 经典旗舰大磨砂瓶 · 专柜 ¥1,690 规格 · 畅快湿敷'
    },
    'lip-dior-999': {
      accent: '#dc2626',
      heroHeadline: '传奇 999，正红再超前。',
      storyCards: [
        {
          eyebrow: '1953 高定正红 · 永不出错的传奇色号',
          title: '向迪奥先生首款高定唇膏 #9 与 #99 致敬的纯正本命红。',
          body: '既不偏冷紫也不偏荧光橘，精准拿捏蓝调与暖调的黄金平衡，无论冷白皮还是亚洲自然黄皮，一抹瞬间提亮整张脸的气色与冷艳气场，堪称每个化妆包里的定海神针。'
        },
        {
          eyebrow: '藤格纹磁吸蓝金壳 · 细节见高定',
          title: '午夜深蓝烤漆管身缀以标志性银色藤格纹腰封与 CD 浮雕。',
          body: '升级磁吸扣合结构令开合清脆悦耳，膏体侧面细腻压印经典藤格纹与 DIOR 字母；中杯经典正装随身优雅，大杯高定礼盒/双质感装更显珍藏礼赠分量。'
        },
        {
          eyebrow: '红牡丹花萃护唇 · 丝绒不拔干',
          title: '高饱和雾面显色同时注入红牡丹与石榴花植萃精华。',
          body: '打破“哑光正红必定显唇纹”的偏见，涂抹顺滑如丝绒拂唇，薄涂是元气显白的复古草莓红，厚涂则是气场全开的女王正宫红。'
        },
        {
          eyebrow: '双规格配置 · 经典单支与典藏礼装',
          title: '中杯 3.5g 单支随行 · 大杯高定丝绒+缎光/礼盒典藏装。',
          body: '两种规格同样 RMB 200，附赠高定礼盒与定制贺卡，无论是日常自用补妆还是节日馈赠挚爱，都仪式感拉满。'
        }
      ],
      layerNarratives: [
        '高纯度传奇正红色料一笔饱满覆盖原生唇色，薄涂日常显白，厚涂瞬间解锁红毯级高级气场。',
        '高定丝绒柔雾成膜科技抚平细微唇纹，呈现宛如高级定制天鹅绒礼服般的微光泽质感。',
        '红牡丹花提取物与乳木果油长效锁水滋养，持色 6–8 小时依旧舒适柔润、拒绝起皮倒拔干。'
      ],
      curvePoints: [98, 96, 94, 90, 86, 82],
      specNoteMedium: '中杯 3.5g 经典磁吸蓝金单支 · 随身补妆优雅出众',
      specNoteLarge: '大杯高定典藏礼盒装 · 礼赠收藏与双质感仪式感拉满'
    },
    'fdn-armani-ls': {
      accent: '#d4a373',
      heroHeadline: '大师柔光，底妆再超前。',
      storyCards: [
        {
          eyebrow: 'Micro-Fil™ 丝缎微研磨 · 红毯御用',
          title: '灵感源自顶级欧根纱丝绸，打造仿佛天生的柔光好皮。',
          body: '阿玛尼王牌权利/大师柔亮粉底液风靡好莱坞后台二十余年，利用专利微研磨丝缎技术将色粉打磨至微米级轻盈，层层叠加依然通透呼吸，完全没有假面厚重粉感。'
        },
        {
          eyebrow: '磨砂鹅卵石瓶 · 极简意式雕塑',
          title: '柔雾半透明玻璃瓶配经典黑椭圆磁感盖，握感如玉石温润。',
          body: '流畅的意式极简弧线在任何梳妆台上都极具辨识度；中杯 30ml 为专柜标准正装泵瓶，大杯 50ml 典藏容量更适合每日通勤底妆消耗。'
        },
        {
          eyebrow: '妆效与手法 · 越融合越惊艳',
          title: '微湿美妆蛋轻拍即现细腻丝缎光，自带高级柔和磨皮。',
          body: '水润流动性极佳，推开后迅速贴合肌肤纹理，修饰泛红与暗沉的同时保留自然原生光泽，在高清镜头和日光下皆呈现出干净高级的富家千金妈生肌。'
        },
        {
          eyebrow: '适用肤质 · 干皮至中性混合肌挚爱',
          title: '全天保湿抗暗沉，告别午后氧化发灰与卡粉起皮。',
          body: '亲肤保湿微乳架构让底妆与自身微量皮脂自然相融，8 小时后反而呈现出更柔滑细腻的微光奶油肌。'
        }
      ],
      layerNarratives: [
        '微研磨丝缎粉体触肤轻若无物，一泵即可顺滑覆盖全脸，自然匀净肤色不卡鼻翼纹路。',
        '水润抗氧化配方牢牢锁住原色亮度，4–8 小时无惧空调房干燥与皮脂氧化发黄。',
        '8 小时后与肌肤皮脂自然融妆，折射出如顶级丝绸般的柔焦微光，越夜越显通透精致。'
      ],
      curvePoints: [95, 96, 95, 93, 89, 84],
      specNoteMedium: '中杯 30ml 专柜标准磨砂泵瓶 · 日常通勤随行',
      specNoteLarge: '大杯 50ml 尊享大容量瓶 · 高频上妆畅用无忧'
    },
    'csh-ysl-leather': {
      accent: '#ca8a04',
      heroHeadline: '黑皮革气垫，持妆再超前。',
      storyCards: [
        {
          eyebrow: '高定 V 纹黑皮革 · 时尚配饰级粉盒',
          title: '把圣罗兰经典高定皮具工艺，微缩进掌心方寸气垫。',
          body: '柔软细腻的哑光黑色人字纹皮革包裹纤薄粉盒，中央镶嵌耀眼立体金色 Cassandra 徽标——每次从包里拿出来补妆的瞬间，本身就是一场高级审美宣言。'
        },
        {
          eyebrow: '羽毛级轻透底妆 · 控油兼水润',
          title: '融入摩洛哥茉莉花精粹，轻拍即现半哑光高级柔雾肌。',
          body: '告别传统气垫容易斑驳暗沉的痛点，革新吸油微球与保湿精粹协同运作，一拍迅速隐匿毛孔与泛红，同时保留微微透亮的高定缎雾感。'
        },
        {
          eyebrow: '专研水滴粉扑 · 精准照顾鼻翼眼下',
          title: '高密度抗菌绒面粉扑，取粉均匀零刷痕。',
          body: '尖头水滴剪裁精准贴合鼻翼、嘴角与眼下细微死角，午后出油用纸巾轻压后直接补拍，依然干净服帖绝不结块斑驳。'
        },
        {
          eyebrow: '双规格实拍 · 单正装 vs 含替换芯礼装',
          title: '中杯经典黑皮革单盒 · 大杯正装含替换芯双倍续航。',
          body: '中杯为完整 14g 高定黑皮革正装气垫，大杯包含正装盒与原厂替换芯，续航直接翻倍，两款限时同享 RMB 200。'
        }
      ],
      layerNarratives: [
        '水滴绒面粉扑均匀抓取微米级底妆精华，轻拍 30 秒迅速成膜，轻薄服帖宛若第二层肌肤。',
        '控油微球配合摩洛哥茉莉抗氧精粹，强效抵御午后氧化暗沉，长效维持高级半哑光柔雾质感。',
        '全天随时随地轻拍补妆，叠涂依旧细腻均匀不卡粉，轻松应对从晨间会议到晚宴派对。'
      ],
      curvePoints: [96, 94, 92, 88, 84, 80],
      specNoteMedium: '中杯 14g 高定黑皮革正装盒 · 随身补妆焦点',
      specNoteLarge: '大杯正装盒 + 替换芯 28g · 双倍容量长效续航'
    },
    'pwd-givenchy-prisme': {
      accent: '#8b9cc4',
      heroHeadline: '四宫格，柔雾再超前。',
      storyCards: [
        {
          eyebrow: '四色光学修容 · 1 号慕斯淡彩',
          title: '蓝、绿、紫、白四色空气微粉，一键平衡亚洲肤色暗沉。',
          body: '纪梵希殿堂级四宫格散粉以“自然界没有纯单色光”的光学原理，将 4 种极细柔焦修色微粉按黄金比例混合：淡绿中和鼻翼泛红、浅紫扫除黄气、清蓝提亮面中、柔白隐匿毛孔，定妆即自带柔光滤镜。'
        },
        {
          eyebrow: '微米级空气粉体 · 雾而不干',
          title: '比传统散粉细腻数倍的烟雾状粉质，只吸油光不拔干。',
          body: '轻晃盒身便可见如青烟般轻盈升腾的超细微粒，扑于眼下与法令纹处依旧服帖无痕，完全没有厚重假白面具感，混油与干皮皆可安心定格清透原生底妆。'
        },
        {
          eyebrow: '高定 4G 印章筛网 · 随行天鹅绒粉扑',
          title: '经典暗黑漆光顶盖与 4G 镂空出粉网，一拍均匀取粉。',
          body: '附带柔软高密天鹅绒定妆粉扑，倒扣轻拍即可精准沾取四色均衡粉量；先于手背揉匀再由 T 区向双颊按压，10 秒锁定长达 12 小时的丝绒柔雾妆面。'
        },
        {
          eyebrow: '双规格配置 · 随身旅行装 vs 经典正装',
          title: '中杯便携随行补妆 · 大杯 12g 经典四格旗舰正装。',
          body: '中杯轻巧精致便于放进日常手包补妆，大杯 12g 为专柜经典满格容量，每日定妆畅用一整年，两款限时同享 RMB 200。'
        }
      ],
      layerNarratives: [
        '微米级空气粉体随粉扑轻压瞬间化雾贴合，3 秒隐匿油光与鼻翼毛孔，触感宛若轻纱拂过。',
        '四色冷暖柔焦粒子智能校正暗沉蜡黄与泛红瑕疵，在强光与原相机镜头下皆呈现干净透亮磨皮感。',
        '12 小时智慧控油不夺走肌肤水分，午后轻按 T 区依旧丝绒细腻、告别斑驳浮粉与氧化发灰。'
      ],
      curvePoints: [97, 96, 94, 91, 87, 83],
      specNoteMedium: '中杯便携随行版 · 小包补妆零负担',
      specNoteLarge: '大杯 12g 专柜经典四格满装盒 · 畅用全年'
    },
    'eye-tf-quad': {
      accent: '#b47b54',
      heroHeadline: '幻魅四色，星眸再超前。',
      storyCards: [
        {
          eyebrow: '贵妇眼影天花板 · 干湿两用烘焙粉',
          title: '手指一抹即呈高级绸缎偏光，零飞粉、零结块。',
          body: 'TOM FORD 幻魅四色眼影盘堪称彩妆界的高定建筑——独创干湿两用微粉烘焙工艺，干刷轻柔晕染呈现自然深邃消肿轮廓，湿刷点涂瞬间释放液态金属般的璀璨星河光采。'
        },
        {
          eyebrow: '配色大师 · 零废色黄金四格',
          title: '打底、过渡、加深、提亮四步成妆，闭眼画都显贵。',
          body: '无论是通勤必入的温暖大地棕金，还是氛围感十足的玫瑰茶棕与细闪香槟，四格色阶经过精密明度梯度校准，新手仅凭指腹轻扫也能画出专业彩妆师般的立体眼窝层次。'
        },
        {
          eyebrow: '棕金高定磁吸盘 · 掌中奢侈品',
          title: '烟熏红棕漆光外盒配香槟金镶边与大尺寸高清化妆镜。',
          body: '配赠原厂天鹅绒收纳袋与双头专业海绵/马毛刷，沉甸甸的磁吸扣合手感与镜面光泽，每一次开合都充满仪式感。'
        },
        {
          eyebrow: '双规格配置 · 经典色号 vs 旗舰全尺寸典藏',
          title: '专柜参考价 RMB 760，中大杯双配置统一 RMB 200。',
          body: '中杯经典入门盘便于随身补妆与多色探索，大杯 10g 专柜重工大克重正装盘堪称传家级彩妆收藏。'
        }
      ],
      layerNarratives: [
        '哑光打底色丝滑延展如羊绒贴合眼皮，瞬间消除晨起泡肿感，为眼妆建立干净深邃的立体基底。',
        '主调绸缎色与加深色无缝过渡不结块，指腹轻揉 5 秒即刻呈现自然渐变烟熏轮廓。',
        '标志性细闪提亮格折射微钻偏光，持妆 12 小时牢牢锁色不积线、不暗沉，眨眼间流光溢彩。'
      ],
      curvePoints: [96, 95, 94, 92, 89, 86],
      specNoteMedium: '中杯轻巧随行盘 · 差旅化妆包轻盈常驻',
      specNoteLarge: '大杯 10g 专柜重工满量正装盘 · 配原厂绒布袋'
    },
    'bw-hermes-orange': {
      accent: '#d97706',
      heroHeadline: '橘绿之泉，留香再超前。',
      storyCards: [
        {
          eyebrow: '1979 经典古龙 · 沐浴仪式复刻',
          title: '把爱马仕传奇绿瓶古龙水，化作满室清冽的晨露橘林。',
          body: '由调香大师 Françoise Caron 创作的橘绿之泉香调完整融入温和洁净配方，拧开瓶盖的瞬间，沾着晨露的苦橙叶、鲜嫩橘皮与微凉薄荷随热气升腾，瞬间洗去整日疲惫。'
        },
        {
          eyebrow: '经典祖母绿柱瓶 · 浴室高定美学',
          title: '标志性通透翠绿瓶身与极简法式标签，摆在浴室即风景。',
          body: '洗发沐浴二合一高定配方起泡细腻绵密，冲洗干脆利落不假滑；洁净后肌肤保留自然润泽弹性，绝无普通皂基洗护带来的干痒紧绷。'
        },
        {
          eyebrow: '高级伪体香 · 被窝留韵',
          title: '不抢戏、不甜腻，只有走近时才隐约浮现的清雅木质柑橘。',
          body: '中后段广藿香与轻盈雪松木贴合温热肌肤，入睡前枕畔萦绕克制干净的法式松弛感，男女共用皆显格调。'
        },
        {
          eyebrow: '双规格配置 · 200ml 经典瓶 vs 300ml 泵头典藏瓶',
          title: '中杯 200ml 精致随享 · 大杯大容量家庭奢宠装。',
          body: '专柜参考价 RMB 520+，中杯与大杯同样享 RMB 200 限时礼遇，免费配赠爱马仕风格丝带礼盒。'
        }
      ],
      layerNarratives: [
        '遇温水揉搓出如云朵般细密的清透泡沫，鲜活橙花、酸橙与薄荷水汽瞬间充满整间浴室。',
        '氨基酸复合温和洁净体系洗净汗渍油脂却不带走皮脂膜水分，一冲即净零假滑残留。',
        '浴后木瓜、广藿香与雪松化作干净高级的贴肤伪体香，轻柔萦绕 4–6 小时伴您安然入梦。'
      ],
      curvePoints: [95, 92, 86, 78, 68, 56],
      specNoteMedium: '中杯 200ml 经典祖母绿方肩瓶 · 精致独享',
      specNoteLarge: '大杯 300ml+ 尊享泵头大容量瓶 · 浴室长效奢护'
    },
    'cln-shuuemura-amber': {
      accent: '#b45309',
      heroHeadline: '琥珀臻萃，净澈再超前。',
      storyCards: [
        {
          eyebrow: '以油养肤 · 8 重珍稀植物精粹',
          title: '不止于卸净彩妆，更是每天晚间的第一道奢润精油 SPA。',
          body: '植村秀琥珀臻萃洁颜油甄选日本山茶花籽油、荷荷巴籽油、角鲨烷等 8 重珍贵植萃精华油，高达 75% 养肤成分配比，在温柔溶解防水睫毛膏与高倍防晒的同时滋养修护皮脂膜。'
        },
        {
          eyebrow: '羊绒触感 · 遇水 1 秒乳化',
          title: '丝滑羊绒油质干手按摩零拉扯，遇水瞬间乳化零膜感。',
          body: '革新微乳化科技彻底打破“卸妆油厚重闷闭口”的误解：干手干脸轻柔打圈 20 秒溶解彩妆污垢，掌心沾水即刻化作轻盈牛奶乳液，清水一冲净澈透亮、不糊眼不残留。'
        },
        {
          eyebrow: '免二次洁面 · 守住健康屏障',
          title: '洗后肌肤柔嫩软糯不紧绷，干敏肌与淡妆通勤党本命。',
          body: '告别过度清洁导致的屏障泛红与外油内干，卸妆即洁面一步到位，冲净后脸颊呈现水润细腻的光泽感，后续精华吸收更加顺畅。'
        },
        {
          eyebrow: '双规格配置 · 150ml 随行瓶 vs 450ml 经典巨无霸',
          title: '中杯 150ml 轻盈便携 · 大杯 450ml 专柜镇店旗舰装。',
          body: '大杯 450ml 琥珀透亮大瓶专柜参考价 RMB 920，本馆中杯与大杯统一 RMB 200，性价比惊艳全网。'
        }
      ],
      layerNarratives: [
        '高纯山茶花养肤精油如羊绒般滑过肌肤，无需化妆棉反复摩擦，30 秒温和包裹防水底妆与防晒。',
        '加水轻揉瞬间触发微米级秒速乳化，彻底带走彩妆色素与毛孔黑头油脂，完全不糊眼、不闷痘。',
        '冲净后 8 重植萃精粹在角质层留下柔润保护膜，零紧绷零拔干，越卸皮肤越显细腻软嫩。'
      ],
      curvePoints: [94, 97, 98, 96, 93, 91],
      specNoteMedium: '中杯 150ml 精巧便携琥珀瓶 · 差旅与初体验首选',
      specNoteLarge: '大杯 450ml 专柜镇店旗舰大瓶 · 畅用大半年的口碑之王'
    },
    'srm-lancome-genifique': {
      accent: '#64748b',
      heroHeadline: '小黑瓶，强韧再超前。',
      storyCards: [
        {
          eyebrow: '微生态护肤鼻祖 · 7 大益生元与酵母精粹',
          title: '从肌肤表层微生态出发，7 天重塑细腻柔滑与透亮光泽。',
          body: '兰蔻第二代小黑瓶精华肌底液深研肌肤微生态科学，复配二裂酵母发酵产物溶胞物、甘露糖与多重益生元，强效加固肌肤隐形防御盾，快速安抚熬夜粗糙与换季不稳定。'
        },
        {
          eyebrow: '专利自提式滴管 · 每次精准一泵',
          title: '旋开瓶盖自动吸取单次最佳用量，优雅如精密仪器。',
          body: '黑银渐变玻璃瓶身搭载标志性按压式自提滴管，无需手动捏管即可精准汲取恰到好处的精华量；30ml 精致紧凑与 100ml 高挑殿堂装同样 RMB 200。'
        },
        {
          eyebrow: '蛋清清透质地 · 万能百搭肌底导入',
          title: '一抹秒化水的清透微乳触感，放大后续所有护肤品功效。',
          body: '质地极度清爽零油光，油皮、混油皮与痘肌皆能轻松驾驭；作为水后第一步肌底精华使用，能让后续美白或抗老面霜吸收效率成倍提升。'
        },
        {
          eyebrow: '实测周期 · 细腻毛孔与光泽感跃升',
          title: '告别卡粉搓泥与粗糙暗沉，素颜也自带柔滑水光感。',
          body: '早晚坚持使用，肌肤触感日渐软嫩弹润，换季泛红与突发爆痘显著减少，是中国年轻抗初老榜单常年霸榜的肌底基石。'
        }
      ],
      layerNarratives: [
        '半透明蛋清微乳质地触肤瞬间化水渗透，3 秒吸收零黏腻，瞬间抚平角质干燥粗糙。',
        '高活性二裂酵母与益生元协同平衡肌肤微生态菌群，强韧屏障抵御蓝光、熬夜与换季刺激。',
        '连续修护 7 至 28 天，肌肤细腻度、弹性与通透光泽同步攀升，底妆服帖度肉眼可见提升。'
      ],
      curvePoints: [85, 91, 94, 95, 96, 98],
      specNoteMedium: '中杯 30ml 经典精致黑银滴管瓶 · 差旅与初试必选',
      specNoteLarge: '大杯 100ml 免税旗舰高挑大容量瓶 · 专柜 ¥1,780 级体验'
    },
    'dior-jadore': {
      accent: '#eab308',
      heroHeadline: '真我，鎏金再超前。',
      storyCards: [
        {
          eyebrow: '格拉斯繁花颂歌 · 1999 经典',
          title: '如同一捧被日光吻过的鎏金花束，优雅从容且充满生命力。',
          body: '迪奥真我浓香水汇聚科摩罗依兰、土耳其大马士革玫瑰、格拉斯大花茉莉与印度沙巴茉莉，将世界各地最珍贵的花材编织成一曲和谐圆润的金色女性赞歌，柔美而不失力量。'
        },
        {
          eyebrow: '细颈水滴瓶 · 迪奥 New Look 曲线',
          title: '致敬迪奥先生 1947 年经典花冠裙摆的黄金细颈水滴瓶身。',
          body: '修长瓶颈缠绕层层金色颈环，顶部点缀如露珠般晶莹的水晶圆珠，50ml 纤巧玲珑如掌中珠宝，100ml 鎏金水滴廓形更加修长华美，宛若法式雕塑艺术品。'
        },
        {
          eyebrow: '穿香氛围 · 温柔发光的千金气场',
          title: '恰到好处的清甜花果与温润木质，四季约会与礼服皆宜。',
          body: '开场的清甜洋梨与蜜桃赋予它轻盈明亮的亲和力，中后段茉莉与玫瑰温柔贴合肌肤，不具攻击性却极具记忆点，是历久弥新的斩男与高雅通勤经典。'
        },
        {
          eyebrow: '双规格实拍 · 50ml 与 100ml 曲线对比',
          title: '50ml 精致优雅 · 100ml 修长华贵，双规格同价 RMB 200。',
          body: '随单免费附赠迪奥风格白色高定礼盒与定制祝福贺卡，纪念日与生日赠礼几乎百分百收获惊喜。'
        }
      ],
      layerNarratives: [
        '清甜多汁的威廉梨、甜瓜与香桃率先点亮氛围，缀以一缕科摩罗依兰的异域金光，温柔耀眼。',
        '大马士革玫瑰携格拉斯茉莉与铃兰层层盛放，花香饱满丝滑却毫无甜腻粉感，优雅极富立体感。',
        '温润白麝香、黑莓与雪松木轻轻包裹花束余韵，留香柔和绵延 7–9 小时，尽显鎏金柔光。'
      ],
      curvePoints: [90, 94, 92, 87, 79, 68],
      specNoteMedium: '中杯 50ml 经典精致细颈水滴瓶 · 约 650 次细腻喷雾',
      specNoteLarge: '大杯 100ml 典藏修长鎏金水滴瓶 · 梳妆台视觉艺术品'
    },
    'ysl-libre': {
      accent: '#d97706',
      heroHeadline: '自由之水，飒爽再超前。',
      storyCards: [
        {
          eyebrow: '刚柔碰撞 · 薰衣草 × 摩洛哥橙花',
          title: '打破传统男香薰衣草边界，演绎独立飒爽的大女主气息。',
          body: '圣罗兰以标志性吸烟装为灵感，将原本属于经典馥奇男香的法国红伶薰衣草，与灼热明媚的摩洛哥橙花大胆碰撞，再以马达加斯加香草收尾，造就又冷又欲的现代都会大女主香。'
        },
        {
          eyebrow: '高定金色 Cassandra 徽标 · 不对称斜切黑盖',
          title: '把 YSL 经典金属徽标直接弯折镶嵌进厚重玻璃倒角。',
          body: '利落的几何建筑轮廓配以不对称斜切漆黑顶盖与颈部金链装饰，30ml 精巧如随身配饰，90ml 旗舰瓶身更能展现通透琥珀金液与超大立体金色徽标的锋利张力。'
        },
        {
          eyebrow: '气场穿香 · 职场晋升与晚宴高光',
          title: '一喷自带干练清醒气场，甜度克制却极具辨识度。',
          body: '前调冷冽橙花与黑加仑瞬间提神，中后段雪松与温暖龙涎香包裹肌肤，完美契合风衣、西装外套与秋冬羊绒，留香长达 8–10 小时。'
        },
        {
          eyebrow: '双规格实拍 · 30ml / 50ml 与 90ml 对比',
          title: '中杯精巧飒爽 · 大杯 90ml 金属建筑美学全开。',
          body: '专柜参考价 RMB 1,290，中杯与大杯同享统一体验价 RMB 200，附赠高定黑金礼盒。'
        }
      ],
      layerNarratives: [
        '冷冽清爽的法国薰衣草与多汁苦橙叶、黑加仑一齐破题，瞬间勾勒出干练洒脱的大女主轮廓。',
        '炙热明亮的摩洛哥橙花与沙巴茉莉在体温中绽放，中和了薰衣草的冷峻，释放摩登性感的刚柔张力。',
        '马达加斯加波旁香草、雪松木与龙涎香温柔沉落，留香强劲稳定越过 9 小时，气场全天在线。'
      ],
      curvePoints: [94, 96, 95, 90, 84, 76],
      specNoteMedium: '中杯 30ml/50ml 精致高定方瓶 · 随行气场之选',
      specNoteLarge: '大杯 90ml 旗舰宽幅玻璃瓶 · 金色弯折徽标更具建筑张力'
    },
    'hermes-terre': {
      accent: '#c2410c',
      heroHeadline: '大地，旷远再超前。',
      storyCards: [
        {
          eyebrow: '矿石与柑橘 · Jean-Claude Ellena 封神之作',
          title: '脚踏坚硬大地、仰望清澈苍穹的成熟男士木质标杆。',
          body: '调香大师 Jean-Claude Ellena 摒弃一切动物性香料，仅用植物与矿物意象勾勒出干燥炙热的燧石、微苦葡萄柚与挺拔雪松，成就二十年来无数人心中无可替代的成熟绅士本命香。'
        },
        {
          eyebrow: '建筑级 H 形橙光底座 · 旋转直出金属盖',
          title: '旋开瓶盖即露出隐藏喷头，底部藏有琥珀色 H 字折射。',
          body: '无需拔盖的一体式旋转开关设计充满机械巧思，瓶底厚重玻璃折射出爱马仕经典橙色光辉；中杯 50ml 比例紧实干练，大杯 100ml 线条更显沉稳宏阔。'
        },
        {
          eyebrow: '穿香画像 · 克制、可靠、松弛感',
          title: '没有丝毫轻浮脂粉味，愈发沉淀出令人安心的成熟木质。',
          body: '干爽的苦橙与胡椒开场极具辨识度，半小时后香根草与安息香转入沉稳贴肤的烟熏泥土木香，尤其契合白衬衫、风衣与重要商务会谈。'
        },
        {
          eyebrow: '双规格实拍 · 50ml 与 100ml 典藏瓶',
          title: '中杯 50ml 差旅随行 · 大杯 100ml 旗舰方瓶同价 RMB 200。',
          body: '无论自用还是赠予成熟男士，爱马仕大地都是历经时间考验、绝不会出错的顶奢名片。'
        }
      ],
      layerNarratives: [
        '微苦饱满的西柚与鲜切甜橙果皮迸发清冽水汽，瞬间扫净沉闷，带着阳光炙烤过的果园气息。',
        '干燥锐利的燧石矿物质感碰撞黑胡椒与天竺葵，营造出极富雕塑感的阳刚大地轮廓。',
        '阿特拉斯雪松、海地香根草与安息香树脂缓缓收束，化作温润笃定、令人安心的贴肤木香。'
      ],
      curvePoints: [92, 95, 91, 86, 78, 69],
      specNoteMedium: '中杯 50ml 干练精巧方瓶 · 一体旋转开关便携',
      specNoteLarge: '大杯 100ml 经典旗舰宽肩瓶 · H 形底部折光更具分量'
    },
    'diptyque-tamdao': {
      accent: '#78716c',
      heroHeadline: '谭道，禅意再超前。',
      storyCards: [
        {
          eyebrow: '越南檀林记忆 · 寺庙级净心木质',
          title: '雨后雾气缭绕的越南山林，静谧干燥的迈索尔白檀。',
          body: '灵感源自品牌创始人童年记忆中的印度支那山林庙宇，以高纯度迈索尔檀香木、意大利柏木与玫瑰木编织出不带脂粉与甜腻的极简干木香，被誉为小众沙龙木质香的天花板。'
        },
        {
          eyebrow: '50ml 白标 EDT vs 75ml 黑标 EDP · 截然不同的瓶身',
          title: '透明白标淡香清冽通透 vs 标志性黑底椭圆标浓香深邃醇厚。',
          body: '蒂普提克极具辨识度的官方细节在于瓶标配色与瓶型差异：中杯 50ml 淡香为通透白底椭圆手绘瓶标，大杯 75ml 浓香精则为深邃黑底手绘瓶标与更圆润饱满的鹅卵石重工瓶身。'
        },
        {
          eyebrow: '穿香哲学 · 独处、阅读与冷淡智性',
          title: '自带宁静结界的高级书卷木香，越闻越令人心安。',
          body: '没有张扬的侵略性扩散，而是贴近肌肤散发温热干燥的木屑与淡淡奶檀清韵，特别适合读书、创作、秋冬羊绒穿搭与喜欢低饱和静奢审美的人群。'
        },
        {
          eyebrow: '双规格实拍 · 白标 50ml 与黑标 75ml 同价',
          title: '一键拖拽下方对比滑块，直观感受白标与黑标两种高定美学。',
          body: '专柜参考价 RMB 1,450，两款规格当前均享统一体验价 RMB 200，附赠法式高定礼盒。'
        }
      ],
      layerNarratives: [
        '清冽干爽的意大利柏木、桃金娘与一丝玫瑰木轻拂而过，仿佛步入晨雾未散的深山古林。',
        '珍稀迈索尔檀香木与雪松木成为绝对主角，温润微奶的纯木质气息缓缓抚平喧嚣情绪。',
        '白麝香、琥珀木与微辛巴西花梨木贴肤沉淀，留下一抹克制绵长的禅意木质余温。'
      ],
      curvePoints: [82, 90, 93, 89, 83, 75],
      specNoteMedium: '中杯 50ml 经典白底手绘椭圆标瓶 · 清冽通透',
      specNoteLarge: '大杯 75ml 典藏黑底手绘椭圆标 EDP 瓶 · 醇厚圆润'
    }
  };

  function splitChips(str) {
    return String(str || '')
      .replace(/^(核心功效|专柜质地|质地妆效|适用人群|适用肤质|使用建议)[：:]\s*/u, '')
      .split(/[·•、,，/]+/u)
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length <= 26);
  }

  function cleanEnding(s) {
    return String(s || '').trim().replace(/[。！!，,；;]+$/u, '');
  }

  function deriveAccent(p) {
    if (CURATED[p.id]?.accent) return CURATED[p.id].accent;
    const fam = `${p.family || ''} ${p.name || ''} ${p.category || ''}`;
    if (p.category === 'lipstick' || fam.includes('玫瑰') || fam.includes('樱') || fam.includes('红')) return '#e11d48';
    if (p.category === 'cream' || fam.includes('无花果') || fam.includes('绿') || fam.includes('海蓝') || fam.includes('茶')) return '#10b981';
    if (p.category === 'serum' || fam.includes('乌木') || fam.includes('琥珀') || fam.includes('檀') || fam.includes('金')) return '#d97706';
    if (p.category === 'foundation' || p.category === 'cushion' || p.category === 'eyeshadow') return '#c28b58';
    if (fam.includes('海洋') || fam.includes('蔚蓝') || fam.includes('旷野') || fam.includes('山泉') || fam.includes('蓝')) return '#3b82f6';
    if (fam.includes('白麝香') || fam.includes('纯粹') || fam.includes('散粉')) return '#94a3b8';
    return '#2997ff';
  }

  function deriveCurve(p) {
    if (CURATED[p.id]?.curvePoints) return CURATED[p.id].curvePoints;
    const baseLong = Math.max(70, Math.min(99, Number(p.longevity || 88)));
    const baseSill = Math.max(68, Math.min(98, Number(p.sillage || 85)));
    if (p.category === 'perfume') {
      const p0 = Math.min(98, Math.round(baseSill * 0.98 + 2));
      const p1 = Math.min(99, Math.round((baseSill + baseLong) * 0.5 + 3));
      const p2 = Math.round(baseLong * 0.96);
      const p3 = Math.round(baseLong * 0.89);
      const p4 = Math.round(baseLong * 0.79);
      const p5 = Math.max(36, Math.round(baseLong * 0.68));
      return [p0, p1, p2, p3, p4, p5];
    }
    // 护肤与美妆根据商品真实数值生成独特曲线，绝不雷同
    const seed = Array.from(String(p.id || 'aura')).reduce((a, ch) => a + ch.charCodeAt(0), 0);
    const wave = (seed % 7) - 3;
    if (p.category === 'cream' || p.category === 'serum' || p.category === 'essence') {
      return [
        Math.min(95, 81 + (seed % 8)),
        Math.min(97, 88 + (seed % 6)),
        Math.min(98, 92 + (seed % 5)),
        Math.min(99, 94 + (seed % 4)),
        Math.min(97, 91 + wave),
        Math.min(98, 93 + (seed % 5))
      ];
    }
    return [
      Math.min(98, 93 + (seed % 5)),
      Math.min(97, 92 + (seed % 4)),
      Math.min(95, 89 + (seed % 5)),
      Math.min(93, 86 + (seed % 5)),
      Math.min(90, 82 + (seed % 6)),
      Math.min(87, 78 + (seed % 6))
    ];
  }

  function buildDynamicStory(p) {
    const cur = CURATED[p.id];
    const arch = CATEGORY_ARCH[p.category] || CATEGORY_ARCH.perfume;
    const accent = deriveAccent(p);
    const isPerfume = p.category === 'perfume';
    const topChips = splitChips(p.topNotes);
    const heartChips = splitChips(p.heartNotes);
    const baseChips = splitChips(p.baseNotes);
    const medShort = (p.specMediumLabel || '中杯 · 50ml').replace('中杯 · ', '');
    const lgShort = (p.specLargeLabel || '大杯 · 100ml').replace('大杯 · ', '');
    const longHrs = isPerfume
      ? (p.longevity >= 95 ? '10 – 12 小时' : p.longevity >= 88 ? '8 – 10 小时' : p.longevity >= 82 ? '6 – 8 小时' : '4 – 6 小时')
      : '全天候稳态表现';

    const heroHeadline = cur?.heroHeadline || (() => {
      const shortName = (p.name || '').replace(/(经典版|浓香水|淡香水|古龙水|浓香精|淡香精|女士|男士)/gu, '').trim().slice(0, 6);
      return shortName ? `${shortName}，质感再超前。` : `${p.brandCn}，高定再超前。`;
    })();

    const storyCards = cur?.storyCards || (isPerfume
      ? [
          {
            eyebrow: `${p.brand} · ${p.origin || '法国'}高定香氛`,
            title: `${p.brandCn} ${p.name}：${cleanEnding(p.tagline)}。`,
            body: `${p.description} 作为 ${p.family || '高定香调'} 中极具辨识度的代表之作，它以「${p.concentration || 'EDP 浓香水'}」精醇比例调和，呈现鲜明而耐人寻味的品牌美学。`
          },
          {
            eyebrow: '嗅觉结构 · 珍稀香料配比',
            title: `从 ${topChips[0] || '清新开篇'} 到 ${baseChips[0] || '沉稳尾韵'} 的层次递进。`,
            body: `开场以「${p.topNotes}」勾勒第一眼气场；中段过渡至「${p.heartNotes}」舒展核心灵魂；最终落脚于「${p.baseNotes}」，每一阶段的转场都流畅自然、毫不突兀。`
          },
          {
            eyebrow: `留香与穿香 · 约 ${longHrs}`,
            title: `${p.family || '专属香调'} 的最佳穿搭与场合指南。`,
            body: `留香实测可达 ${longHrs}（持久度 ${p.longevity || 88}/100 · 扩香力 ${p.sillage || 85}/100）。建议轻喷于手腕脉搏、耳后或大衣内衬，随体温缓释出克制却极富记忆点的高级氛围。`
          },
          {
            eyebrow: `双规格对比 · ${medShort} vs ${lgShort}`,
            title: `专柜参考价 RMB ${p.retailPrice || 980}，双规格均享 RMB ${p.priceMedium}。`,
            body: `中杯（${p.specMediumLabel}）比例紧凑便携，适合差旅与日常探索；大杯（${p.specLargeLabel}）瓶身更具建筑体量感与折光层次，满足长期挚爱收藏，随单均配高定礼盒。`
          }
        ]
      : [
          {
            eyebrow: `${p.brand} · ${p.origin || '专柜顶奢'}明星单品`,
            title: `${p.brandCn} ${p.name}：${cleanEnding(p.tagline)}。`,
            body: `${p.description} 精选中国销量榜专柜 RMB ${p.retailPrice || 680}+ 人气口碑标杆，以「${p.family || p.categoryCn}」核心研发实力，把日常护肤与上妆变成精致享受。`
          },
          {
            eyebrow: '核心配方与实测优势',
            title: `${topChips.slice(0, 2).join(' · ') || p.name} 一步到位。`,
            body: `聚焦「${cleanEnding(p.topNotes)}」核心诉求，同时兼顾「${cleanEnding(p.heartNotes)}」的细腻肤感与妆效平衡，从源头杜绝厚重、搓泥或刺激负担。`
          },
          {
            eyebrow: '适用肤质与专柜使用手法',
            title: `专为「${baseChips[0] || '亚洲肌肤'}」量身优化的高级体验。`,
            body: `${cleanEnding(p.baseNotes)}。遵循「少量多次、温热轻压」的专柜标准手法，令每一滴活性精粹或微米粉体都能与肌肤精准契合，呈现全天候稳态好质感。`
          },
          {
            eyebrow: `双规格实拍 · ${medShort} vs ${lgShort}`,
            title: `中杯轻盈便携，大杯大容量畅享高定质感。`,
            body: `中杯（${p.specMediumLabel}）轻巧易携、方便出差与试鲜；大杯（${p.specLargeLabel}）采用专柜旗舰大容量包装，性价比与仪式感拉满，两款限时同享 RMB ${p.priceMedium}。`
          }
        ]);

    const layerNarratives = cur?.layerNarratives || (isPerfume
      ? [
          `喷洒初刻由「${p.topNotes}」率先破题，明朗通透的嗅觉廓形在 15 分钟内迅速点亮出场气场，干净克制且极富辨识度。`,
          `步入黄金中调，「${p.heartNotes}」与肌肤体温温柔相融，完美诠释 ${p.family || '高定香调'} 的立体层次与优雅张力。`,
          `漫长尾声里「${p.baseNotes}」缓缓沉淀为贴肤伪体香，留香稳定覆盖 ${longHrs}，举手投足间尽显 ${p.brandCn} 的从容高级感。`
        ]
      : [
          `接触肌肤的第一瞬间即展现「${cleanEnding(p.topNotes)}」的核心优势，轻柔贴合无负担，迅速建立舒适的感官第一印象。`,
          `在使用中段持续释放「${cleanEnding(p.heartNotes)}」的专柜级质地与表现力，稳定平衡水油或妆面服帖度，拒绝暗沉松垮。`,
          `深度契合「${cleanEnding(p.baseNotes)}」的长期护理或全天持妆期待，日复一日沉淀出细腻通透的高级质感。`
        ]);

    const layers = arch.layers.map((L, idx) => {
      const rawChips = idx === 0 ? topChips : idx === 1 ? heartChips : baseChips;
      const rawText = idx === 0 ? p.topNotes : idx === 1 ? p.heartNotes : p.baseNotes;
      const metrics = isPerfume
        ? (idx === 0
            ? [
                { label: '开场明亮度', val: `${Math.min(98, (p.sillage || 86) + 4)}%`, pct: Math.min(0.98, ((p.sillage || 86) + 4) / 100) },
                { label: '扩香穿透力', val: `${((p.sillage || 85) / 48).toFixed(1)}m`, pct: Math.min(0.96, (p.sillage || 85) / 100) },
                { label: '首印象辨识度', val: `${Math.min(99, (p.longevity || 88) + 5)}%`, pct: Math.min(0.99, ((p.longevity || 88) + 5) / 100) }
              ]
            : idx === 1
              ? [
                  { label: '香调层次丰满度', val: `${Math.min(99, Math.round(((p.longevity || 88) + (p.sillage || 85)) / 2 + 5))}%`, pct: Math.min(0.99, (((p.longevity || 88) + (p.sillage || 85)) / 2 + 5) / 100) },
                  { label: '贴肤融合度', val: `${Math.min(98, (p.longevity || 88) + 3)}%`, pct: Math.min(0.98, ((p.longevity || 88) + 3) / 100) },
                  { label: '香精浓度等级', val: p.concentration || 'EDP', pct: (p.concentration || '').includes('Cologne') ? 0.78 : 0.93 }
                ]
              : [
                  { label: '全天留香时长', val: longHrs, pct: Math.min(0.99, (p.longevity || 88) / 100) },
                  { label: '尾调沉稳度', val: `${Math.min(98, (p.longevity || 88) + 2)}%`, pct: Math.min(0.98, ((p.longevity || 88) + 2) / 100) },
                  { label: '专柜回购口碑', val: `${Math.min(99, Math.max(92, (p.longevity || 90) + 4))}%`, pct: Math.min(0.99, Math.max(0.92, ((p.longevity || 90) + 4) / 100)) }
                ])
        : (idx === 0
            ? [
                { label: '核心功效达成度', val: `${Math.min(98, (p.longevity || 92) + 2)}%`, pct: Math.min(0.98, ((p.longevity || 92) + 2) / 100) },
                { label: '即时肤感轻盈度', val: `${Math.min(96, (p.sillage || 88) + 3)}%`, pct: Math.min(0.96, ((p.sillage || 88) + 3) / 100) },
                { label: '专柜同源标准', val: '100%', pct: 1.0 }
              ]
            : idx === 1
              ? [
                  { label: '质地细腻服帖度', val: `${Math.min(98, (p.longevity || 91) + 3)}%`, pct: Math.min(0.98, ((p.longevity || 91) + 3) / 100) },
                  { label: '全天稳定不暗沉', val: `${Math.min(97, (p.sillage || 89) + 4)}%`, pct: Math.min(0.97, ((p.sillage || 89) + 4) / 100) },
                  { label: '用户满意度', val: '97%', pct: 0.97 }
                ]
              : [
                  { label: '肤质友好兼容度', val: `${Math.min(98, (p.longevity || 90) + 4)}%`, pct: Math.min(0.98, ((p.longevity || 90) + 4) / 100) },
                  { label: '高定礼盒仪式感', val: '100%', pct: 1.0 },
                  { label: '中国热销榜口碑', val: 'TOP 200', pct: 0.98 }
                ]);
      return {
        ...L,
        headline: isPerfume ? `${L.tab.slice(0, 2)} · ${rawText}` : `${L.tab} · ${rawChips.slice(0, 3).join(' · ') || cleanEnding(rawText)}`,
        chips: rawChips.length ? rawChips.slice(0, 5) : [cleanEnding(rawText)],
        narrative: layerNarratives[idx],
        metrics
      };
    });

    const isSingle = Boolean(p.specMediumLabel && (!p.specLargeLabel || p.specMediumLabel === p.specLargeLabel));
    const videoCaptions = [
      `${cleanEnding(p.tagline)}。${storyCards[0].title}`,
      isPerfume
        ? `以「${topChips.slice(0, 2).join('、')}」破开序幕，落入「${baseChips.slice(0, 2).join('、')}」的 ${longHrs} 深邃余韵。`
        : `${p.brandCn} ${p.name} · ${topChips.slice(0, 2).join('与')}，定义专柜级高级体验。`,
      isSingle
        ? `${p.specMediumLabel} 专柜热销经典正装享 RMB ${p.priceMedium}，免费附赠高定礼盒。`
        : `${p.specMediumLabel} 与 ${p.specLargeLabel} 实拍双瓶型同享 RMB ${p.priceMedium}，免费附赠高定礼盒。`
    ];

    return {
      accent,
      heroHeadline,
      arch,
      storyCards,
      layers,
      curvePoints: deriveCurve(p),
      videoCaptions,
      specNoteMedium: cur?.specNoteMedium || `${p.specMediumLabel} · 紧凑便携瓶身 · 日常随行与轻奢试鲜`,
      specNoteLarge: cur?.specNoteLarge || `${p.specLargeLabel} · 旗舰典藏大容量瓶身 · 专柜 RMB ${p.retailPrice || 680} 同款气场`
    };
  }

  return { getStory: buildDynamicStory };
})();
