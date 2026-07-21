const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/healthz', (req, res) => res.send('OK'));
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const QUESTION_BANK = [
    // === 动植物与自然 ===
    "一种动物", "一种植物", "一种水果", "一种蔬菜", "一种花卉", "一种树木",
    "一种宠物", "一种鸟类", "一种鱼类", "一种昆虫", "一种海洋动物", "一种野生动物",
    "一种哺乳动物", "一种爬行动物", "一种两栖动物", "一种恐龙", "一种农场动物",
    "一种水生植物", "一种多肉植物", "一种坚果", "一种菌类", "一种草药",
    "一种天气", "一种季节", "一种自然现象", "一种天体", "一种自然景观",

    // === 食物与饮品 ===
    "一种食物", "一种饮料", "一种甜品", "一种零食", "一种主食", "一种调味料",
    "一种汤", "一种面食", "一种早餐", "一种快餐", "一种小吃", "一种烧烤食物",
    "一种火锅食材", "一种冰淇淋口味", "一种蛋糕", "一种饼干", "一种糖果", "一种巧克力",
    "一种果汁", "一种茶", "一种咖啡", "一种奶制品", "一种冷饮", "一种热饮",
    "一种面包", "一种奶酪", "一种炒菜", "一种凉菜", "一种酱料", "一种食用油",

    // === 日常物品 ===
    "一种颜色", "一种形状", "一种数字", "一种字母", "一种味道", "一种气味", "一种声音",
    "一种家具", "一种家电", "一种厨具", "一种餐具", "一种清洁工具", "一种文具",
    "一种玩具", "一种工具", "一种容器", "一种装饰品", "一种灯具", "一种钟表",
    "一种电子产品", "一种手机品牌", "一种电脑品牌", "一种手机APP", "一种社交软件",
    "一种游戏", "一种棋类", "一种球类", "一种乐器", "一种体育用品", "一种健身器材",

    // === 人物与职业 ===
    "一种职业", "一种运动员", "一种歌手", "一种演员", "一种主持人", "一种作家",
    "一位科学家", "一位历史人物", "一位超级英雄", "一位卡通人物", "一位童话人物",
    "一位动漫角色", "一位游戏角色", "一位网红", "一位明星", "一位导演",

    // === 地点与场所 ===
    "一个国家", "一座城市", "一个省会", "一个景点", "一个公园", "一个博物馆",
    "一个游乐场", "一个动物园", "一个水族馆", "一个图书馆", "一个商场", "一个超市",
    "一个餐厅", "一个咖啡馆", "一个快餐店", "一个奶茶店", "一个书店", "一个花店",
    "一个医院", "一个学校", "一个机场", "一个火车站", "一个体育场", "一个电影院",

    // === 交通与出行 ===
    "一种交通工具", "一种汽车品牌", "一种飞机类型", "一种船只", "一种火车类型",
    "一种出行方式", "一种交通标志", "一种道路类型", "一种桥梁类型",

    // === 服饰与装扮 ===
    "一种衣服", "一种裤子", "一种裙子", "一种外套", "一种鞋子", "一种帽子",
    "一种包包", "一种首饰", "一种发型", "一种化妆品", "一种护肤品",

    // === 文化与艺术 ===
    "一种语言", "一种文字", "一种字体", "一种节日", "一种习俗", "一种礼仪",
    "一种舞蹈", "一种音乐风格", "一种乐器", "一首歌", "一部电影", "一部电视剧",
    "一部动画片", "一部纪录片", "一部综艺节目", "一本小说", "一本漫画", "一本杂志",
    "一种绘画风格", "一种建筑风格", "一种舞蹈类型", "一种戏剧类型",

    // === 体育与运动 ===
    "一种运动", "一种田径项目", "一种水上运动", "一种冬季运动", "一种武术",
    "一种健身动作", "一种瑜伽姿势", "一种拉伸动作", "一种球类运动", "一种棋类游戏",

    // === 教育与学习 ===
    "一个学科", "一个数学概念", "一种数学符号", "一个几何图形", "一种计量单位",
    "一种化学元素", "一种物理现象", "一种生物类别", "一种科学实验", "一种发明",
    "一个成语", "一个典故", "一句古诗", "一个英文单词", "一种标点符号",

    // === 动漫与影视（大众向） ===
    "一部日本动漫", "一部国产动画", "一部迪士尼电影", "一部漫威电影", "一部科幻电影",
    "一部喜剧电影", "一部恐怖电影", "一部爱情电影", "一部动作电影", "一部悬疑电影",
    "一位动漫角色", "一种动漫里的武器", "一种动漫超能力", "一个动漫中的动物伙伴",
    "一个动漫组织", "一位声优", "一部经典的电视剧", "一部童年回忆动画",

    // === 网络与科技 ===
    "一个网站", "一个搜索引擎", "一种社交媒体", "一个视频平台", "一个直播平台",
    "一个购物平台", "一种支付方式", "一种游戏类型", "一个游戏主机", "一种编程语言",
    "一种电脑外设", "一种手机功能", "一种网络热词", "一种表情包", "一种短视频类型",

    // === 抽象与感觉 ===
    "一种情绪", "一种感觉", "一种性格", "一种表情", "一种动作", "一种姿势",
    "一种愿望", "一种理想", "一种梦想", "一种超能力", "一种魔法", "一种技能",
    "一种爱好", "一种习惯", "一种礼仪", "一种规则", "一种标志", "一种符号",

    // === 场所与区域 ===
    "厨房里有什么", "教室里有什么", "医院里有什么", "超市里有什么", "海滩上有什么",
    "公园里有什么", "动物园里有什么", "图书馆里有什么", "太空里有什么", "海底有什么",
    "森林里有什么", "沙漠里有什么", "花园里有什么", "操场上有什么", "生日派对上有什么",
    "春节有什么", "中秋节有什么", "端午节有什么", "婚礼上有什么", "运动会上有什么",

    // === 宽泛类型补充 ===
    "一种常见的植物", "一种常见的昆虫", "一种常见的鸟类", "一种常见的鱼类",
    "一种常见的甜品", "一种常见的零食", "一种常见的饮料", "一种常见的调料",
    "一种常见的蔬菜", "一种常见的水果", "一种常见的运动", "一种常见的游戏",
    "一种常见的职业", "一种常见的交通工具", "一种常见的家用电器", "一种常见的文具",
    "一种常见的玩具", "一种常见的服装", "一种常见的饰品", "一种常见的发型",
    "一种常见的手机品牌", "一种常见的汽车品牌", "一种常见的动漫", "一种常见的电影类型",
    // === 新增200个宽泛问题 ===
"一种常见的厨房用品", "一种清洁用品", "一种收纳工具", "一种照明设备",
"一种床上用品", "一种洗漱用品", "一种常见的化妆品", "一种护肤品",
"一种常见的发型", "一种常见的帽子款式", "一种常见的眼镜类型", "一种常见的包",
"一种常见的饰品", "一种常见的手表品牌", "一种常见的鞋类品牌", "一种常见的服装品牌",
"一个快餐连锁品牌", "一个饮料品牌", "一个零食品牌", "一个冰淇淋品牌",
"一个巧克力品牌", "一个糖果品牌", "一个调味品品牌", "一个方便面品牌",
"一个牛奶品牌", "一个酸奶品牌", "一个矿泉水品牌", "一个运动品牌",
"一个手机品牌", "一个电脑品牌", "一个家电品牌", "一个汽车品牌",
"一个常见的APP", "一个社交平台", "一个视频网站", "一个音乐平台",
"一个购物网站", "一个外卖平台", "一个出行软件", "一个导航工具",
"一个搜索引擎", "一个邮箱服务", "一个云存储", "一个直播平台",
"一个游戏类型", "一个手机游戏", "一个电脑游戏", "一个桌游",
"一个棋类游戏", "一个球类游戏", "一个童年游戏", "一个户外游戏",
"一个聚会游戏", "一个综艺节目", "一档脱口秀", "一部纪录片类型",
"一部经典的动画", "一部国产电视剧", "一部美剧", "一部韩剧",
"一部日剧", "一个常见的电视广告", "一个网络红人", "一个短视频类型",
"一个常见的表情包", "一个网络热词", "一个热搜话题", "一个流行梗",
"一种常见的舞蹈", "一种常见的音乐风格", "一个常见的乐器", "一首常见的儿歌",
"一首常见的流行歌曲", "一位知名歌手", "一位知名演员", "一位知名运动员",
"一个著名的旅游景点", "一个世界遗产", "一个自然奇观", "一个著名的博物馆",
"一个著名的图书馆", "一所知名大学", "一个著名的公园", "一个著名的广场",
"一个常见的节日", "一个传统习俗", "一种餐桌礼仪", "一种问候方式",
"一种感谢方式", "一种道歉方式", "一种祝福语", "一种告别语",
"一种常见的天气现象", "一种常见的自然灾害", "一种常见的环保行为", "一种节能方式",
"一种常见的健身方式", "一种常见的运动项目", "一个常见的瑜伽动作", "一个常见的拉伸动作",
"一种常见的急救方法", "一种常见的消防设施", "一种安全标志", "一种交通标志",
"一种公共标识", "一种环保标志", "一种常见的图形符号", "一种常见的统计图表",
"一种常见的几何图形", "一种常见的数学符号", "一种常见的计量单位", "一种常见的颜色名称",
"一种常见的形状", "一种常见的图案", "一种常见的字体风格", "一种常见的材质",
"一种常见的面料", "一种常见的金属", "一种常见的宝石", "一种常见的木材",
"一种常见的中药材", "一种常见的西药", "一种常见的疫苗", "一种常见的医疗器械",
"一种常见的体检项目", "一个常见的学科", "一个常见的科学实验", "一种常见的发明",
"一个常见的历史事件", "一个常见的朝代", "一位古代人物", "一个常见的成语故事",
"一句常见的古诗", "一个常见的英文单词", "一种常见的标点符号", "一个常见的语法术语",
"一种常见的修辞手法", "一种常见的文学体裁", "一部经典小说", "一个经典文学角色",
"一个神话人物", "一个童话故事", "一个常见的寓言", "一个常见的绘本",
"一种常见的爱好", "一种常见的收藏", "一种常见的宠物", "一种常见的家庭植物",
"一种常见的路边野花", "一种常见的树木", "一种常见的菌类", "一种常见的昆虫",
"一种常见的鸟类", "一种常见的鱼类", "一种常见的海洋生物", "一种常见的贝壳",
"一种常见的恐龙", "一种常见的矿石", "一种常见的自然景观", "一种常见的地形",
"一个常见的星座", "一个常见的行星", "一种常见的天气符号", "一种常见的日期",
"一种常见的节日装饰", "一种常见的礼物", "一种常见的庆祝方式", "一种常见的派对主题",
"一种常见的婚礼习俗", "一种常见的毕业活动", "一种常见的团建活动",
"一种常见的早餐搭配", "一种常见的午餐", "一种常见的晚餐", "一种常见的聚餐形式",
"一个常见的外卖食物", "一种常见的夜宵", "一种常见的路边摊小吃",
"一种常见的快餐", "一种常见的自助餐", "一种常见的火锅锅底",
"一种常见的麻辣烫食材", "一种常见的烤串", "一种常见的寿司种类",
"一种常见的披萨口味", "一种常见的汉堡类型", "一种常见的三明治",
"一种常见的沙拉", "一种常见的汤", "一种常见的炖品",
"一种常见的蒸菜", "一种常见的炒饭", "一种常见的盖浇饭",
"一种常见的面条", "一种常见的意面", "一种常见的饺子馅",
"一种常见的包子", "一种常见的馄饨", "一种常见的粽子口味",
"一种常见的月饼馅", "一种常见的汤圆", "一种常见的甜点",
"一种常见的冰品", "一种常见的饮品", "一种常见的鸡尾酒",
"一种常见的碳酸饮料", "一种常见的果汁", "一种常见的茶类",
"一种常见的咖啡", "一种常见的花茶", "一种常见的奶茶口味",
"一种常见的调料", "一种常见的酱料", "一种常见的食用油",
"一种常见的零食", "一种常见的坚果", "一种常见的果干",
"一种常见的膨化食品", "一种常见的糖果", "一种常见的巧克力类型",
"一种常见的饼干", "一种常见的蛋糕", "一种常见的面包",
"一种常见的奶酪", "一种常见的酸奶口味", "一种常见的冰淇淋配料",
"动物园里有什么", "农场里有什么", "超市里有什么", "冰箱里有什么",
"海滩上有什么", "太空里有什么", "海底有什么", "沙漠里有什么",
"花园里有什么", "公园里有什么", "森林里有什么", "游乐场里有什么",
"学校里有什么", "医院里有什么", "图书馆里有什么", "厨房里有什么",
"卧室里有什么", "操场上有什么", "教室里有什么", "书包里有什么",
"铅笔盒里有什么", "化妆包里有什么", "行李箱里有什么", "冰箱里常放的食物",
"出门旅行要带的东西", "早餐吃什么", "午餐吃什么", "晚餐吃什么",
"火锅食材", "烤肉食材", "麻辣烫食材", "烧烤食材",
"冰淇淋的口味", "蛋糕的种类", "饼干的种类", "糖果的种类",
"薯片的味道", "方便面的口味", "饮料的类型", "果汁的种类",
"茶的种类", "咖啡的种类", "奶茶的小料", "酸奶的口味",
"奶酪的种类", "面包的种类", "沙拉酱的种类", "调味料的种类",
"中式面点", "西式糕点", "街头小吃", "夜市美食",
"日式料理", "韩国料理","粥的种类", "汤的种类", "炒饭的配料", "盖浇饭的浇头",
"三明治的夹心", "汉堡的配料", "披萨的馅料", "寿司的食材",
"饺子的馅料", "包子的馅料", "馄饨的馅料", "粽子的馅料",
"月饼的馅料", "汤圆的馅料", "早餐常见的搭配", "下午茶点心",
"节日传统食品", "圣诞节食物", "感恩节食物", "万圣节糖果",
"生日派对食物", "看电影时常吃的零食", "看球赛时常喝饮料", "户外野餐带的美食",
"烧烤时常用的调料", "吃火锅常蘸的调料", "吃饺子常蘸的调料", "厨房必备工具",
"清洁卫生用品", "浴室用品", "洗漱用品", "个人护理用品",
"化妆品", "护肤步骤用品", "防晒用品", "驱蚊产品",
"冬季保暖用品", "夏季清凉用品", "雨天装备", "健身运动装备",
"瑜伽辅具", "游泳用具", "登山装备", "露营用品",
"钓鱼装备", "球类运动器材", "田径运动器材","客厅常见家具", "书房常见物品", "儿童玩具", "乐高积木系列",
"卡牌游戏", "桌面游戏", "电子游戏类型",
"手机游戏类型", "电脑外设", "数码产品", "智能家居设备",
"常见的家电品牌", "手机的功能", "电脑软件", "手机APP分类",
"社交媒体App", "可再生能源","著名的河流", "著名的山脉", "著名的湖泊", "著名的瀑布",
"著名的岛屿", "著名的沙漠", "著名的峡谷", "著名的建筑",
"著名的古迹", "绘画工具","小说类型", "文学流派", "修辞手法", "标点符号",
];

const rooms = {};

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

function getRequiredVotes(totalPlayers, mode) {
    if (mode === 'all') return totalPlayers;
    if (mode === 'threeFourths') return Math.ceil(totalPlayers * 3 / 4);
    if (mode === 'half') return Math.ceil(totalPlayers / 2);
    return totalPlayers;
}

function initRoom(roomCode, hostId) {
  rooms[roomCode] = {
    hostId,
    players: new Map(),
    playerCounter: 0,
    gameState: {
      winScore: 15,
      currentQuestion: '',
      currentLetter: '',
      phase: 'lobby',
      uploadedWords: [],
      votingTarget: null,
      scores: {},
      rerollVotes: {},
      skipVotes: {},
      countdown: 0,
      lastApproved: null,
      voteModeRatio: 'all',
      voteModeTargets: ['reroll', 'skip', 'vote']
    }
  };
}

function getRoomByPlayerId(playerId) {
  for (const code in rooms) {
    if (rooms[code].players.has(playerId)) return rooms[code];
  }
  return null;
}

function updatePlayerList(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  const players = Array.from(room.players.values()).map(p => ({
    id: p.id,
    nickname: p.nickname,
    ready: p.id === room.hostId ? true : p.ready,
    isHost: p.id === room.hostId
  }));
  io.to(roomCode).emit('playerListUpdate', {
    players,
    gameState: room.gameState
  });
}

function broadcastGameState(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  const players = Array.from(room.players.values()).map(p => ({
    id: p.id,
    nickname: p.nickname,
    ready: p.id === room.hostId ? true : p.ready,
    isHost: p.id === room.hostId
  }));
console.log('广播 gameState.phase:', room.gameState.phase, 'lastApproved:', room.gameState.lastApproved);  
  io.to(roomCode).emit('onlineQuestionLetter', {
    gameState: room.gameState,
    players
  });
}

function startVoting(room) {
  const words = room.gameState.uploadedWords;
  if (words.length === 0) {
    room.gameState.votingTarget = null;
    room.gameState.phase = 'playing';
    return;
  }
  const nextWord = words.find(w => !w.votes || Object.keys(w.votes).length < room.players.size - 1);
  if (nextWord) {
    room.gameState.votingTarget = nextWord;
    room.gameState.phase = 'voting';
  } else {
    room.gameState.votingTarget = null;
    room.gameState.phase = 'playing';
  }
}

function checkAllVoted(votesMap, totalPlayers, room, type) {
    const targets = room.gameState.voteModeTargets;
    // 如果当前环节不在选中的目标中，则使用默认的全票
    if (!targets.includes(type)) {
        const required = totalPlayers;
        return Object.values(votesMap).filter(v => v === true).length >= required;
    }
    const required = getRequiredVotes(totalPlayers, room.gameState.voteModeRatio);
    return Object.values(votesMap).filter(v => v === true).length >= required;
}

function handleReroll(room) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let newLetter;
  do {
    newLetter = letters[Math.floor(Math.random() * 26)];
  } while (newLetter === room.gameState.currentLetter && letters.length > 1);
  room.gameState.currentLetter = newLetter;
  room.gameState.uploadedWords = [];
  room.gameState.votingTarget = null;
  room.gameState.rerollVotes = {};
  room.gameState.skipVotes = {};
  room.gameState.countdown = 0;
  room.gameState.lastApproved = null;
  room.gameState.phase = 'playing';
}

function handleSkip(room) {
  room.gameState.currentQuestion = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
  room.gameState.currentLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
  room.gameState.uploadedWords = [];
  room.gameState.votingTarget = null;
  room.gameState.rerollVotes = {};
  room.gameState.skipVotes = {};
  room.gameState.countdown = 0;
  room.gameState.phase = 'playing';
  room.gameState.lastApproved = null;
}

function startNewRound(room) {
  room.gameState.currentQuestion = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
  room.gameState.currentLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
  room.gameState.uploadedWords = [];
  room.gameState.votingTarget = null;
  room.gameState.rerollVotes = {};
  room.gameState.skipVotes = {};
  room.gameState.countdown = 0;
  room.gameState.phase = 'playing';
  room.gameState.lastApproved = null;
}

function handleVoteCompletion(room) {
  const target = room.gameState.votingTarget;
  if (!target) return;
  const totalVoters = room.players.size - 1;
  const votedCount = Object.keys(target.votes || {}).length;
  if (votedCount >= totalVoters) {
    const approveCount = Object.values(target.votes).filter(v => v === 'approve').length;
    const required = room.gameState.voteModeTargets.includes('vote') 
    ? getRequiredVotes(room.players.size - 1, room.gameState.voteModeRatio) 
    : (room.players.size - 1);
    const allApproved = approveCount >= required;
    const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
    if (allApproved) {
      room.gameState.scores[target.playerId] = (room.gameState.scores[target.playerId] || 0) + 1;
      if (room.gameState.scores[target.playerId] >= room.gameState.winScore) {
        room.gameState.phase = 'gameover';
        io.to(roomCode).emit('onlineGameOver', {
          winner: target.playerId,
          scores: room.gameState.scores,
          players: Array.from(room.players.values()).map(p => ({
            id: p.id,
            nickname: p.nickname,
            ready: p.id === room.hostId ? true : p.ready,
            isHost: p.id === room.hostId
          }))
        });
        return;
      }

      // 全票通过：保存通过者信息
      room.gameState.lastApproved = {
        playerId: target.playerId,
        word: target.word,
        rank: target.rank
      };
      room.gameState.votingTarget = null;
      room.gameState.uploadedWords = [];
      room.gameState.rerollVotes = {};
      room.gameState.skipVotes = {};

      // 开启动态倒计时
      room.gameState.countdown = 3;
      room.gameState.phase = 'roundEnd';
      broadcastGameState(roomCode);

      let remaining = 3;
      const interval = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          clearInterval(interval);
          startNewRound(room);
          broadcastGameState(roomCode);
        } else {
          room.gameState.countdown = remaining;
          broadcastGameState(roomCode);
        }
      }, 1000);
    } else {
      // 被否决：标记该词语，继续下一个投票
      target.rejected = true;
      room.gameState.votingTarget = null;
      startVoting(room);
      broadcastGameState(roomCode);
    }
  }
}function handlePlayerLeave(room, playerId) {
  if (!room.players.has(playerId)) return;

  if (room.gameState.votingTarget && room.gameState.votingTarget.playerId === playerId) {
    room.gameState.votingTarget = null;
    startVoting(room);
  } else if (room.gameState.votingTarget) {
    if (room.gameState.votingTarget.votes) {
      delete room.gameState.votingTarget.votes[playerId];
    }
    const totalVoters = room.players.size - 1;
    if (Object.keys(room.gameState.votingTarget.votes || {}).length >= totalVoters) {
      handleVoteCompletion(room);
    }
  }

  delete room.gameState.rerollVotes[playerId];
  delete room.gameState.skipVotes[playerId];

  room.players.delete(playerId);

  if (room.hostId === playerId && room.players.size > 0) {
    room.hostId = Array.from(room.players.keys())[0];
  }

  const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
  if (room.players.size === 0) {
    if (roomCode) delete rooms[roomCode];
  } else {
    updatePlayerList(roomCode);
  }
}

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('createRoom', () => {
    const roomCode = generateRoomCode();
    initRoom(roomCode, socket.id);
    const room = rooms[roomCode];
    room.playerCounter = 1;
    room.players.set(socket.id, {
      id: socket.id,
      nickname: 'Player1',
      ready: false,
      score: 0
    });
    socket.join(roomCode);
    socket.emit('roomCreated', {
      roomCode,
      players: Array.from(room.players.values()).map(p => ({
        id: p.id,
        nickname: p.nickname,
        ready: p.id === room.hostId ? true : p.ready,
        isHost: p.id === room.hostId
      }))
    });
  });

socket.on('transferHost', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return;           // 仅当前房主可转让
    const targetId = data.playerId;
    if (!room.players.has(targetId) || targetId === socket.id) return;
    room.hostId = targetId;                                   // 转移房主
    const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
    updatePlayerList(roomCode);                               // 广播，客户端自动更新 isHost
});

  socket.on('joinRoom', (data) => {
    const code = data.roomCode;
    const room = rooms[code];
    if (!room) {
      socket.emit('roomError', { message: '房间不存在' });
      return;
    }
    room.playerCounter++;
    const nickname = 'Player' + room.playerCounter;
    room.players.set(socket.id, {
      id: socket.id,
      nickname: nickname,
      ready: false,
      score: 0
    });
    socket.join(code);
    // 如果游戏已经进行，新玩家从0分开始
    if (room.gameState.phase !== 'lobby' && room.gameState.phase !== 'gameover') {
      room.gameState.scores[socket.id] = 0;
    }
    socket.emit('roomJoined', {
      roomCode: code,
      isHost: socket.id === room.hostId,
      gameState: room.gameState,
      players: Array.from(room.players.values()).map(p => ({
        id: p.id,
        nickname: p.nickname,
        ready: p.id === room.hostId ? true : p.ready,
        isHost: p.id === room.hostId
      }))
    });
    updatePlayerList(code);
  });

  socket.on('changeNickname', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room) return;
    const player = room.players.get(socket.id);
    if (player) {
      player.nickname = data.nickname.substring(0, 20);
      updatePlayerList(Object.keys(rooms).find(k => rooms[k] === room));
    }
  });

  socket.on('changeWinScore', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return;
    const score = Math.min(30, Math.max(5, parseInt(data.winScore) || 10));
    room.gameState.winScore = score;
    updatePlayerList(Object.keys(rooms).find(k => rooms[k] === room));
  });

  socket.on('updateScore', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return;           // 必须是当前房主
    const targetId = data.playerId;
    const newScore = parseInt(data.score);
    if (isNaN(newScore)) return;
    if (newScore < 0 || newScore >= room.gameState.winScore) return;
    if (!room.players.has(targetId)) return;

    // 更新分数
    if (!room.gameState.scores) room.gameState.scores = {};
    room.gameState.scores[targetId] = newScore;

    const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
    updatePlayerList(roomCode);   // 广播最新分数
  });

  socket.on('changeVoteMode', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return;
    if (data.ratio && ['all', 'threeFourths', 'half'].includes(data.ratio)) {
        room.gameState.voteModeRatio = data.ratio;
    }
    if (data.targets && Array.isArray(data.targets)) {
        room.gameState.voteModeTargets = data.targets;
    }
    updatePlayerList(Object.keys(rooms).find(k => rooms[k] === room));
});

  socket.on('toggleReady', () => {
    const room = getRoomByPlayerId(socket.id);
    if (!room) return;
    const player = room.players.get(socket.id);
    if (player && socket.id !== room.hostId) {
      player.ready = !player.ready;
      updatePlayerList(Object.keys(rooms).find(k => rooms[k] === room));
    }
  });

  socket.on('hostStartGame', () => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return;
    const otherPlayers = Array.from(room.players.values()).filter(p => p.id !== room.hostId);
    if (otherPlayers.length === 0 || !otherPlayers.every(p => p.ready)) return;

    room.gameState.scores = {};
    room.players.forEach(p => { room.gameState.scores[p.id] = 0; });
    room.gameState.phase = 'playing';
    room.gameState.currentQuestion = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
    room.gameState.currentLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
    room.gameState.uploadedWords = [];
    room.gameState.votingTarget = null;
    room.gameState.rerollVotes = {};
    room.gameState.skipVotes = {};
    room.gameState.countdown = 0;

    const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
    io.to(roomCode).emit('gameStartSignal', {
      gameState: room.gameState,
      players: Array.from(room.players.values()).map(p => ({
        id: p.id,
        nickname: p.nickname,
        ready: p.id === room.hostId ? true : p.ready,
        isHost: p.id === room.hostId
      }))
    });
  });

  socket.on('uploadWord', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || (room.gameState.phase !== 'playing' && room.gameState.phase !== 'voting')) return;
    const word = data.word.trim();
    if (!word) return;
    room.gameState.uploadedWords.push({
      playerId: socket.id,
      word,
      rank: room.gameState.uploadedWords.length + 1,
      votes: {}
    });
    if (!room.gameState.votingTarget) {
      startVoting(room);
    }
    broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
  });

  socket.on('castVote', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || room.gameState.phase !== 'voting') return;
    const target = room.gameState.votingTarget;
    if (!target || target.playerId === socket.id) return;
    target.votes = target.votes || {};
    target.votes[socket.id] = data.vote;
    handleVoteCompletion(room);
    broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
  });

  socket.on('toggleReroll', () => {
    const room = getRoomByPlayerId(socket.id);
    if (!room) return;
    if (room.gameState.phase !== 'playing' && room.gameState.phase !== 'voting') return;
    const current = room.gameState.rerollVotes[socket.id] || false;
    room.gameState.rerollVotes[socket.id] = !current;
    const totalPlayers = room.players.size;
    if (checkAllVoted(room.gameState.rerollVotes, totalPlayers, room, 'reroll')) {
      room.gameState.phase = 'rerollCountdown';
      room.gameState.countdown = 3;
      broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
      const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
      let remaining = 3;
      const interval = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          clearInterval(interval);
          handleReroll(room);
          broadcastGameState(roomCode);
        } else {
          room.gameState.countdown = remaining;
          broadcastGameState(roomCode);
        }
      }, 1000);
    } else {
      broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
    }
  });

  socket.on('toggleSkip', () => {
    const room = getRoomByPlayerId(socket.id);
    if (!room) return;
    if (room.gameState.phase !== 'playing' && room.gameState.phase !== 'voting') return;
    const current = room.gameState.skipVotes[socket.id] || false;
    room.gameState.skipVotes[socket.id] = !current;
    const totalPlayers = room.players.size;
    if (checkAllVoted(room.gameState.skipVotes, totalPlayers, room, 'skip')) {
      room.gameState.phase = 'skipCountdown';
      room.gameState.countdown = 3;
      broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
      const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
      let remaining = 3;
      const interval = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          clearInterval(interval);
          handleSkip(room);
          broadcastGameState(roomCode);
        } else {
          room.gameState.countdown = remaining;
          broadcastGameState(roomCode);
        }
      }, 1000);
    } else {
      broadcastGameState(Object.keys(rooms).find(k => rooms[k] === room));
    }
  });

  socket.on('leaveRoom', () => {
    const room = getRoomByPlayerId(socket.id);
    if (room) {
      socket.leave(Object.keys(rooms).find(k => rooms[k] === room));
      handlePlayerLeave(room, socket.id);
    }
  });

  socket.on('kickPlayer', (data) => {
    const room = getRoomByPlayerId(socket.id);
    if (!room || socket.id !== room.hostId) return; // 只有房主可以踢人
    const targetId = data.playerId;
    if (targetId === room.hostId) return; // 不能踢自己
    if (room.players.has(targetId)) {
      // 通知被踢玩家
      io.to(targetId).emit('kicked', { message: '你已被房主移出房间' });
      // 从房间移除该玩家（socket可能还在，需要 leave）
      const targetSocket = io.sockets.sockets.get(targetId);
      if (targetSocket) {
        const roomCode = Object.keys(rooms).find(k => rooms[k] === room);
        targetSocket.leave(roomCode);
      }
      handlePlayerLeave(room, targetId);
    }
  });

  socket.on('disconnect', () => {
    const room = getRoomByPlayerId(socket.id);
    if (room) {
      handlePlayerLeave(room, socket.id);
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});