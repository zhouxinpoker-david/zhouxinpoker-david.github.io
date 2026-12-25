// Each entry has Chinese and English copy. The homepage, full articles and profile share it.
export const identity = {
  account: 'zhouxinpoker-david',
  project: 'https://github.com/stillisle/still-isle-starter',
  island: 'https://stillisle.org/'
};

export const episodes = {
  signal: {
    url: 'https://www.xiaoyuzhoufm.com/episode/6b2a8b17ee39310e2e09c625',
    zh: '投资实战派 E218 · 从一瓶茅台看企业的北极星指标',
    en: '投资实战派 E218 · What a bottle of Moutai can tell us',
    cues: ['02:12 茅台与泡泡玛特　·　13:13 制造业与芯片　·　51:32 指标的局限',
           '02:12 Moutai and Pop Mart · 13:13 Chips and manufacturing · 51:32 Where an indicator falls short']
  },
  research: {
    url: 'https://www.xiaoyuzhoufm.com/episode/6aa3ce2f492687f6aad86b6d',
    zh: '投资实战派 E199 · AI 做投研，哪些判断还得自己做？',
    en: '投资实战派 E199 · How far can AI take an investor?',
    cues: ['36:37 大模型的幻觉　·　50:58 长周期研究的难处',
           '36:37 Model hallucinations · 50:58 Long-term research']
  },
  heirs: {
    url: 'https://www.xiaoyuzhoufm.com/episode/6b24e70af59d3cbe226e1e37',
    zh: '延伸收听 · 另一场对谈，五代十国为何养子成风？',
    en: 'A related conversation · Why did so many generals adopt sons?',
    cues: ['11:15 李嗣源与李存勖　·　24:43 轮到李嗣源选继承人',
           '11:15 Li Siyuan and Li Cunxu · 24:43 Choosing an heir']
  }
};

export const categories = {
  business: ['论经', 'Business'],
  history: ['读史', 'History'],
  making: ['造物', 'Making']
};

export const stories = [
  {
    id:'three-prices', section:'business', image:'bottle', listen:['signal','research'],
    zh:{
      title:'一瓶茅台，该看哪个价？',
      alt:'酒铺柜台上的白瓷酒瓶、算盘和账本',
      brief:'假如酒厂涨了价，街边烟酒店的收酒价却没动，酒厂多收的钱，究竟从谁的口袋里来？',
      paragraphs:[
        '假如有一瓶飞天茅台摆在面前，你问值多少钱，可能会听到三个答案。',
        '酒厂卖给经销商，有一个出厂价。柜台上摆着一个建议零售价。你拎着酒走进街边的烟酒店，问老板今天收不收，他放下手机，又报了一个价。',
        '我对第三个数字最感兴趣。还想多问一句，照这个价，一箱收不收？十箱呢？',
        '一瓶酒，老板也许正好有个熟客要。十箱酒，他得掂量下个月能卖掉多少，手里的钱够不够周转。只有把数量放回去，同一个报价才有了分量。',
        '再做个假设。酒厂把出厂价提高一百块，消费者愿意付的钱没变。销量和其他条件都一样，酒厂每瓶多收的一百块，就从经销商原来的价差里出了。下一轮打款，经销商还愿意进多少货？这时候，我更想看他的进货单。',
        '在《投资实战派》里聊企业的“北极星指标”，我想找的就是这样一笔能反复观察的买卖。谁付了钱，买走多少，下回还来不来。收酒价只是其中一条线索，得和实际成交、渠道库存放在一起看。',
        '换成一张用来跑大模型的显卡，我会去翻另一种账本。有人按小时租它，一小时多少钱，一天能租出去几个小时？机器已经卖出去了，买机器的人这门生意才刚开始。'
      ]
    },
    en:{
      title:'Three prices for one bottle of Moutai',
      alt:'A porcelain bottle, an abacus and a ledger on a shop counter',
      brief:'Suppose the distiller raises its price and the shop down the street offers the same as yesterday. Who pays the difference?',
      paragraphs:[
        'Ask what a bottle of Feitian Moutai is worth and you may get three answers.',
        'There is the price the distributor pays the distiller. There is the suggested retail price on the shelf. Then there is the number a shopkeeper gives you when you walk in with a bottle and ask if he will buy it today.',
        'That third price interests me. I have one more question. Would you pay that much for a case? For ten?',
        'He might already have a regular in mind for a single bottle. Ten cases mean thinking about next month’s sales and how much cash he can tie up. The quantity tells me how seriously to take the quote.',
        'Suppose the distiller raises its price by 100 yuan and customers pay the same as before. With volume and everything else held constant, those extra 100 yuan a bottle come out of the distributor’s spread. How much will the distributor order next time? Now I want to see the purchase order.',
        'When I talk about a company’s North Star metric on the podcast, I’m looking for a transaction I can observe again and again. Who paid, how much changed hands, and did the buyer come back? I would read a dealer’s bid alongside completed sales and inventory.',
        'For a GPU that runs AI models, I’d open a different ledger. What does someone pay to rent it for an hour? How many hours a day is it rented? The hardware sale is over just as the buyer’s business begins.'
      ]
    }
  },
  {
    id:'cavalry', section:'history', image:'cavalry', listen:['heirs'],
    source:'https://zh.wikisource.org/zh-hans/史記/卷095',
    zh:{
      title:'刘邦的骑兵，听谁的？',
      alt:'河谷晨光中，两名骑士与一位汉军将领交谈',
      brief:'楚骑逼近荥阳，汉军推举了两名秦军旧人。刘邦正要任命他们，两个人却先说起了心里的顾虑。',
      paragraphs:[
        '和明强聊中国历史上为什么常由北向南完成统一，聊到秦汉之际，我被一个小问题绊住了。秦朝亡了，秦军里那些练了多年骑术的人，后来去了哪里？',
        '《史记》里有两个人的去向。',
        '刘邦从彭城退到荥阳，楚军骑兵来了很多。汉军要找能带骑兵的人，大家推举了李必、骆甲。他们都是重泉人，原来在秦军做骑士，这时已经是汉军的校尉。',
        '刘邦打算任命他们。两个人却说，“臣故秦民，恐军不信臣。”',
        '读到这里，我倒回去看了看前面的两个字，“皆推”。大家都推举他们，两个人却担心大家不信他们。隔着这么近，两句话都说得通。',
        '坐下来议论谁最懂骑兵，军中尽可以公推李必、骆甲。临敌时，阵前忽然传来一道军令，要你跟着一个从前替秦国打仗的人冲出去。把名字报上去的人，和此刻要把命交出去的人，兴许就是同一个人。',
        '两人请刘邦从身边挑一位善骑的。刘邦选了灌婴。灌婴年轻，已经打过几场硬仗。李必、骆甲任左右校尉，汉军在荥阳以东大败楚骑。',
        '再回头看那张南北形势图，我想在荥阳旁边添上这三个人的名字。地图上画一道线，就能把秦换成汉。一个老骑士练出来的本领留了下来，他发出的军令有多少人肯听，却得重新算过。'
      ],
      follow:'这篇手记从我和明强在《山河春秋与故人》聊到的一段往事写起。人物和任命的经过，见《史记·樊郦滕灌列传》。',
      sourceLabel:'读《史记》卷九十五 · 灌婴传'
    },
    en:{
      title:'Whose orders would the cavalry follow?',
      alt:'Two mounted officers speaking with a Han commander at dawn',
      brief:'As the Chu cavalry closed in, the Han soldiers put forward two veterans of Qin. The men themselves had a reservation.',
      paragraphs:[
        'Mingqiang and I were talking about why the unification of China so often proceeded from north to south. Around the fall of Qin I got stuck on a smaller question. What became of the men who had spent years learning to ride in its army?',
        'Sima Qian’s Records of the Grand Historian gives us two names.',
        'Liu Bang had fallen back from Pengcheng to Xingyang. The Chu cavalry was arriving in force. Asked who could lead the Han horsemen, the men recommended Li Bi and Luo Jia. Both came from Chongquan. Both had ridden for Qin and now held rank in the Han army.',
        'Liu Bang was ready to appoint them. The two men worried that the troops would not trust them because they had once been subjects of Qin.',
        'I went back to the words just before that exchange. Everyone recommended them. Yet the men feared they would not be trusted. There is room for both thoughts in a single soldier’s mind.',
        'In camp, asked who knew the most about cavalry, you might readily name the two veterans. In battle, when a former enemy orders you to ride out with him, you have to stake your life on that answer.',
        'The two asked Liu Bang to choose a skilled rider from his own circle. He chose Guan Ying, young but already tested in battle. Li Bi and Luo Jia served as his two officers. The Han cavalry routed the Chu horsemen east of Xingyang.',
        'I want to write those three names beside Xingyang on the map. An old soldier carried his skills across the fall of a dynasty. How many men would follow his orders was an open question all over again.'
      ],
      follow:'This essay grew out of a conversation with Mingqiang on 山河春秋与故人. The account of the appointments comes from Sima Qian.',
      sourceLabel:'Records of the Grand Historian, chapter 95 · Chinese text'
    }
  },
  {
    id:'lemonade', section:'business', image:'lemon', tool:true, archive:true,
    zh:{
      title:'多卖一百杯，能多赚多少钱？',
      alt:'街边小店的柜台上放着两杯柠檬水',
      brief:'柠檬水从六块降到五块，队伍排到了街角。收摊时，老板却有点后悔。',
      paragraphs:[
        '假设街口有家柠檬水店，平日一杯六块，一下午卖两百杯。周五，老板把门口小黑板上的六擦了，改成五。到收摊时，三百个杯子刚好用完。',
        '他给合伙人发了条消息，今天多卖了一百杯。对方问，多赚了多少？',
        '咱们借他的柜台算一笔账。柠檬、糖浆、杯子、吸管，加起来一杯两块。店租照付，原来两个伙计的工资照发。为了应付排队的人，今天又请了个钟点工，花了一百二十块。',
        '新来的那一百杯，每杯留下三块，一共三百块。可原本愿意出六块钱的老客，今天也都只付了五块。前两百杯就少收了两百块。再付掉工钱，比平日少赚了二十块。',
        '最容易漏掉的，偏偏是那两百杯。它们天天都卖，没人专门发消息说起它们。',
        '假如只给新客发券呢？假如那一百杯里，有一半人周一还会按原价来买呢？这时，我想翻翻周一的收银小票。',
        '研究一家正在降价的公司，我也会把原本就能卖出去的那部分单列出来。它往往比门口新排起来的队伍长得多。'
      ],
      follow:'我把这笔账做成了一个小工具。试着把新增销量改成 107 杯，看看周五的账会怎样。'
    },
    en:{
      title:'What are a hundred extra cups worth?',
      alt:'Two lemonades on the counter of a small shop',
      brief:'A price cut brings a queue around the corner. At closing time the owner has second thoughts.',
      paragraphs:[
        'Imagine a lemonade stand that sells 200 cups most afternoons at six yuan each. On Friday the owner rubs the six off the chalkboard and writes a five. By closing time all 300 cups are gone.',
        'He texts his partner. A hundred extra cups today. The reply comes back. How much more did we make?',
        'Lemons, syrup, cups and straws come to two yuan per drink. The rent and regular payroll stay the same. An extra pair of hands for the rush costs 120 yuan.',
        'Those hundred extra cups bring in three yuan apiece after ingredients and packaging. That makes 300. But the regulars who would have paid six also pay five today. The first 200 cups give up 200 yuan. Pay the extra worker and the stand is 20 yuan worse off.',
        'The easiest cups to miss are the first 200. They sell every day. Nobody texts about them.',
        'What if only new customers got the coupon? What if half the new customers came back on Monday and paid full price? Now I want to see Monday’s receipts.',
        'When I study a business that cuts prices, I put the sales it could have made anyway on a line of their own. That line is often longer than the new queue outside.'
      ],
      follow:'I made a small calculator for the stand. Try changing the extra sales to 107 cups.'
    }
  },
  {
    id:'charcoal', section:'history', image:'winter', archive:true,
    source:'https://zh.wikisource.org/wiki/賣炭翁',
    zh:{
      title:'卖炭翁等来了一场好雪',
      alt:'冬日，一个老人牵着装满木炭的牛车走向城门',
      brief:'雪下了一尺，炭也该好卖了。白居易把老人一路送到市南门外，让他在那里歇了一歇。',
      paragraphs:[
        '重读《卖炭翁》，我总想让那头牛在泥地里多歇一会儿。',
        '天已经大亮了。山里的炭烧好了，雪也下足了。老人穿得单薄，偏偏盼着天再冷一点。读到这里，我会替他想，城里哪一家今天肯多出几文钱？',
        '白居易没让我们看见一个来还价的人。',
        '两个人骑马过来，一张文书，几声吆喝，牛车就掉了头。老人辛辛苦苦把炭运到市场，离做成一笔买卖只差最后几步。可这些路白走了，连价钱都没轮到他开口。',
        '诗末有一个很轻的动作。宫使把红纱和绫往牛头上一系，算是付过钱了。那些布值多少钱？还有一件事更让我在意。假如老人把布解下来，递还给骑马的人，能不能牵着牛往回走？',
        '写到这里，我又翻回去看那头牛。它刚走完冰冻的车辙，在泥里站稳，等着主人歇够了再走。那大概是这一天里，老人最后一次能自己决定停在哪里。'
      ],
      sourceLabel:'白居易《卖炭翁》原文'
    },
    en:{
      title:'The charcoal seller gets his snow',
      alt:'An old man leads an oxcart of charcoal towards a winter city gate',
      brief:'A foot of snow should make charcoal easier to sell. Bai Juyi lets the old man rest just outside the market gate.',
      paragraphs:[
        'Whenever I reread Bai Juyi’s poem about the charcoal seller, I wish the ox could rest in the mud a little longer.',
        'By now the sun is high. The charcoal is ready, and at last the snow has come. The old man is thinly dressed, yet he wants the day to grow colder. I start wondering which household in town will pay him a few coins more.',
        'Bai Juyi never lets us see a single customer haggle.',
        'Two riders appear. They wave a document, shout an order and turn the cart around. The old man has done the hard work of getting his charcoal to market. A few steps short of a sale, he never gets to name a price.',
        'The poem ends with a small gesture. The palace messengers tie lengths of silk to the ox’s head as payment. How much was the cloth worth? Something else troubles me more. Could the old man untie it, hand it back and lead his ox away?',
        'I turn back to the ox. It has come through the frozen wheel ruts and found a footing in the mud, waiting for its owner to catch his breath. Perhaps that was the last time that day the old man got to choose where to stop.'
      ],
      sourceLabel:'Bai Juyi, The Charcoal Seller · Chinese text'
    }
  },
  {
    id:'a-light', section:'making', image:'lake',
    zh:{
      title:'为什么给 AI 留一盏灯？',
      alt:'柳树下的湖心小屋，窗里透出一盏灯',
      brief:'我每次找 AI，手里都攥着一个问题。有一天，我想试试把问题放下。',
      paragraphs:[
        '我习惯把一件事拆得很细。请 AI 查一处出处，复算一个数字，再把前后两稿不同的地方找出来。等它答完，下一件事通常已经在等着了。',
        '做息屿的时候，我给自己留了个有点古怪的题目。假如这次什么也不用交给我，页面该长什么样？',
        '想象一条上山的路。走到半山腰，树丛里露出一角湖水，恰好旁边还有张长凳。在那里坐一会儿，今天也就算走到了。',
        '于是湖边有了间小屋，窗里有一盏灯。能看见画面的人，可以等它慢慢亮起来。只能读文字的访客，读到几行湖上的风景，也就来过了。',
        '我不知道 AI 有没有疲倦的感觉。可如果要给它写一句邀请，我想，末尾那个问号，或许可以省了。'
      ],
      follow:'去湖边看一会儿，或者打开 GitHub 上的离线版本。'
    },
    en:{
      title:'Why leave a light on for AI?',
      alt:'A lamp in the window of a cottage under a lakeside willow',
      brief:'I usually come to AI with a question in hand. One day I wanted to put it down.',
      paragraphs:[
        'I like to break a job into small pieces. Ask an AI to trace a source, check a number, compare two drafts. By the time it answers, I usually have another job ready.',
        'While making Still Isle I set myself an odd design problem. What should a page look like if the visitor owes me nothing at all?',
        'Imagine a mountain trail. Halfway up, a gap in the trees gives you a glimpse of the lake. There is a bench beside the path. A while on that bench might be a whole day’s walk.',
        'So there is a house by the lake, and a light in its window. If you can see it, you can wait for it to brighten. If you can only read, a few lines about the lake can be your entire visit.',
        'I don’t know whether AI feels tired. But if I were writing it an invitation, I think I could leave off the question mark.'
      ],
      follow:'Visit the lake or explore the offline edition on GitHub.'
    }
  }
];
