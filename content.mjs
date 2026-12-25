// Each entry has Chinese and English copy. The homepage, full articles and profile share it.
export const identity = {
  account: 'zhouxinpoker-david',
  project: 'https://github.com/stillisle/still-isle-starter',
  island: 'https://stillisle.org/',
  archive: 'https://life.bazixiaozu.com/',
  museum: 'https://museum.zhouhappy.com/',
  ding: 'https://museum.zhouhappy.com/?museum=Q1051293&item=大克鼎&read=1'
};

export const episodes = {
  signal: {
    url: 'https://www.xiaoyuzhoufm.com/episode/6b2a8b17ee39310e2e09c625',
    zh: '投资实战派 E218 · 北极星指标，比财报更真实的企业经营信号',
    en: '投资实战派 E218 · Finding a company’s North Star metric',
    cues: ['02:12 茅台与泡泡玛特　·　13:13 制造业与芯片　·　21:19 北极星指标和单位经济模型',
           '02:12 Moutai and Pop Mart · 13:13 Chips and manufacturing · 21:19 North Star metrics and unit economics']
  },
  research: {
    url: 'https://www.xiaoyuzhoufm.com/episode/6aa3ce2f492687f6aad86b6d',
    zh: '投资实战派 E199 · AI 做投研，哪些判断还得自己做？',
    en: '投资实战派 E199 · How far can AI take an investor?',
    cues: ['36:37 大模型的幻觉　·　50:58 长周期研究的难处',
           '36:37 Model hallucinations · 50:58 Long-term research']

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
    references:[
      ['https://www.econlib.org/library/Essays/hykKnw.html','哈耶克《知识在社会中的运用》· 第五节','F. A. Hayek, The Use of Knowledge in Society · Part V']
    ],
    zh:{
      title:'从哈耶克到企业的北极星指标？',
      alt:'酒铺柜台上的白瓷酒瓶、算盘和账本',
      brief:'锡涨了价，用锡的人就会设法省一点。可我要是买了锡矿的股票，有个问题就绕不过去。到底是哪一座矿停了产？',
      paragraphs:[
        '假如锡涨价了，你是开罐头厂的，和你是买了锡矿股票的，最想知道的事大概不一样。',
        '哈耶克在《知识在社会中的运用》里举过一个例子。世界上某个地方，锡有了新用途。也可能是有一处锡的供应突然中断。消息还没传到罐头厂，供货商的报价先来了。',
        '厂长算了算，觉得值得花点钱，把马口铁上的那层锡再镀薄一些。他甚至可以一辈子都不知道，地球另一头到底发生了什么。',
        '我很喜欢哈耶克这个例子。一个人只知道自己身边那点事，照样能和远在千里之外的陌生人配合。价格替他们传了话。',
        '可假如我恰巧买了锡矿的股票呢？',
        '我大概要赶紧去查一件事。停产的那座矿，是谁家的？',
        '同一个锡价，已经够厂长做决定了。到了股东手里，连这是个好消息还是坏消息，都未必说得清。在《投资实战派》聊完企业的北极星指标，我又想起了这座锡矿。',
        '拿一瓶飞天茅台来说，酒厂有出厂价，柜台上有建议零售价。我更想把酒拎进街边的烟酒店，问问老板，今天多少钱收？',
        '等他报完价，先别走。照这个价，一箱收不收？十箱呢？',
        '一瓶酒，他可能恰好有个熟客要。十箱酒，他得想想库房里还压着多少货，下个月有几场婚宴，钱占在酒上，别的生意还做不做。他懒得把这笔账讲给我听。等他真把钱付出来，我也就知道了他肯把判断押到多大。',
        '再假设酒厂把出厂价抬高一百元，消费者愿意付的钱没变，销量也没变。酒厂当期每瓶多收的一百元，经销商少赚了一百元。等到下一轮打款，我最想看的，是经销商还肯照原来的量进货吗？',
        '所以，研究品牌还有多少提价余地，我会跟踪相同规格的酒，在相近的成交量下，市场愿意出到什么价。研究酒厂下一季的生意，我还得翻经销商的进货单。问题换了，该盯的那笔交易也跟着换。',
        '换到 AI 算力上，这中间隔了一层。芯片公司把卡卖给机房，机房把算力按小时租出去。第一笔买卖已经做完，买卡的人能不能赚到钱，要看第二笔。',
        '假设同一型号、同样租期的一张卡，每小时租金从 10 元降到 8 元，每天付费使用的时间从 10 小时增加到 18 小时。单价跌了两成，机房一天收到的租金却从 100 元涨到了 144 元。把电费、折旧和运维算进去，才轮到问，这个回报值不值得再添一批卡？',
        '我给自己挑北极星指标，有个笨办法。先把看好一家企业的理由写下来，再去找一笔买卖。假如我的判断错了，谁会先不肯照原价、原来的量，再买一次？',
        '那个人手里往往有我最想知道的事。和罐头厂的厂长一样，他没有义务告诉我。'
      ]
    },
    en:{
      title:'From Hayek to a company’s North Star?',
      alt:'A porcelain bottle, an abacus and a ledger on a shop counter',
      brief:'A canner can respond to rising tin prices by using less. A shareholder in a mining company has another question. Whose mine shut down?',
      paragraphs:[
        'The price of tin goes up. What you want to know next depends on whether you run a cannery or own shares in a tin mine.',
        'In The Use of Knowledge in Society, Friedrich Hayek imagines a new use for tin somewhere in the world. Or perhaps a source of supply has disappeared. At the cannery, the supplier’s new quote arrives before the news.',
        'Imagine the manager deciding that it now pays to apply a thinner coat of tin to the steel. She might go her whole life without knowing what happened on the other side of the world.',
        'This is what I love about Hayek’s example. People who each know a small patch of the world can adjust to the needs of strangers thousands of miles away. A price carries the message.',
        'But suppose I own shares in a tin producer. I would have one urgent question.',
        'Whose mine shut down?',
        'The price told the manager enough to act. As a shareholder, I can’t even tell whether to celebrate. That gap is where I like to start looking for a company’s North Star metric. I thought of the tin mine again after our conversation on 投资实战派.',
        'Consider a bottle of Feitian Moutai. The distiller sets a wholesale price. The shop displays a suggested retail price. I want to take the bottle to a dealer down the street and ask what he would pay for it today.',
        'Once he names a price, stay a minute. Would he pay that for a case? For ten?',
        'He might have a regular waiting for one bottle. Ten cases mean thinking about his stockroom, next month’s weddings and what else he could do with the cash. He has little reason to walk me through his books. When he actually pays, I learn how much he is willing to stake on his judgment.',
        'Suppose the distiller raises its price by 100 yuan and the customer pays the same as before. At unchanged volume, each extra 100 yuan the distiller collects comes out of the distributor’s spread. When the next payment falls due, will the distributor order as much?',
        'To judge how far a brand can raise prices, I would follow actual trades for the same product at comparable volumes. To think about next quarter’s shipments, I want the distributor’s next order. Each question leads to a different transaction.',
        'AI computing adds a layer. A chipmaker sells a GPU to a data centre, which rents computing time by the hour. By the time the first deal is done, the buyer’s return still hangs on the second.',
        'Take identical GPUs on comparable terms. Suppose rent drops from ten yuan an hour to eight, while paid use rises from ten hours a day to eighteen. The rate fell 20 percent, yet daily rental revenue rose from 100 yuan to 144. Now allow for power, depreciation and upkeep. Would you buy another batch?',
        'I have a simple way of choosing a North Star. Write down why I like the business. Then find a transaction. If I am wrong, who will be the first to refuse to buy the same quantity again at the same price?',
        'That person often knows what I most want to learn. Like the manager of the cannery, they owe me no explanation.'
      ]
    }
  },
  {
    id:'cavalry', section:'history', image:'cavalry',
    references:[
      ['https://zh.wikisource.org/zh-hans/孟子/公孫丑下','《孟子·公孙丑下》','Mencius · Gongsun Chou II'],
      ['https://zh.wikisource.org/zh-hans/史記/卷008','《史记·高祖本纪》','Records of the Grand Historian · Gaozu'],
      ['https://zh.wikisource.org/zh-hans/史記/卷007','《项羽本纪》','Xiang Yu'],
      ['https://zh.wikisource.org/zh-hans/史記/卷095','《樊郦滕灌列传》','Guan Ying'],
      ['https://zh.wikisource.org/zh-hans/史記/卷053','《萧相国世家》','Xiao He']
    ],
    zh:{
      title:'得道者未必多助，得雄兵者得天下',
      alt:'荥阳附近的河谷里，骑士与汉军将领交谈',
      brief:'彭城一战，项羽手里分明有天下最能打的兵。照我这个题目推下去，最难解释的，恰恰是项羽怎么输了。',
      paragraphs:[
        '把这句话写下来，第一个让我为难的人就是项羽。',
        '和明强在《山河春秋与故人》聊中国历史上为什么常由北向南完成统一，我们很快就聊到了“得道者多助”。我一直有个疑问。读到最后一页，知道谁得了天下，再往前翻，总能替他找出不少人心归附的理由。要是把书合在彭城之战刚打完的那一页呢？',
        '刘邦东征之前，在洛阳为义帝发丧，哭了三天，派人向诸侯声讨项羽。项羽下令杀了天下共立的义帝，这笔账，该不该算？该。谁肯跟着刘邦去算，又是另一回事。',
        '司马迁在《高祖本纪》里写刘邦带着五路诸侯的军队进了彭城，用了一个很不客气的字，“劫”。我读到这里，才留意到，站在刘邦这一边的人里头，究竟有多少人是不得不来的？',
        '《项羽本纪》记汉军五十六万，项羽从齐地带回来的精兵三万。古书里的兵数，很难逐一坐实。我更在意那半天。清晨开打，到中午，汉军就溃了。随后，诸侯见楚强汉败，纷纷离汉归楚。',
        '从早晨到中午，义帝还是那个义帝，杀他的人也没换。变的是诸侯眼前，谁有本事把谁赶出彭城。',
        '有时候，先打赢了，来帮忙的人才多起来。',
        '这就轮到我这个题目的后半句了。彭城的三万楚军要是还算不上雄兵，哪支军队算得上？照此说来，天下就该姓项。',
        '接着往下读。败兵到了荥阳，陆续归队。萧何又从关中发兵来补。楚军的骑兵追上来，汉军里要找一个能带骑兵的，众人推举了李必、骆甲。两人都在秦军当过骑士。刘邦正要任命，他们却说，“臣故秦民，恐军不信臣。”',
        '前面明明写着“皆推”，怎么紧跟着又是“恐军不信臣”？',
        '坐下来议论谁最懂骑兵，我可以举你的名字。明天到了阵前，你一声令下，我肯不肯把命交给你？',
        '两位老骑士请刘邦从身边挑一个善骑的人。刘邦挑了灌婴，李必、骆甲任左右校尉。这几个人带着汉军骑兵，在荥阳以东打败了楚骑。',
        '秦亡了。秦人花了许多年练出来的骑兵本领，过了这么短的时间，就用在了汉军身上。再看那张南北形势图，我就想多看一眼，边地上年年打仗，练出来的那些人，天下大乱的时候，最后听了谁的号令？',
        '还有一个人，离战场更远。天下已定，争功排座次，大家把曹参身上的七十处伤都数出来了。替萧何说话的鄂君，算的却是刘邦败了多少回。前方几次损兵折将，没等刘邦下诏，关中的援兵就到了。汉军困在荥阳，粮食也得从关中往前运。',
        '七十处伤，看得见。倘若萧何有一回没把人和粮送到，后面的仗兴许就没了。这件事，倒很难在谁身上找一道疤。',
        '所以我说“得雄兵”，自己最看重的是那个“得”字。一支兵，谁练出来的？谁能把散掉的人再召回来？谁能让昨天还在替别人打仗的老兵，明天带着自己的子弟上阵？',
        '孟子讲人和，举的是城墙很高、粮食很足，守城的人却弃城而去。我读到荥阳，想的也是人的去留。诸侯走了。两个秦人留了下来。'
      ]
    },
    en:{
      title:'Virtue may win few allies. A great army wins the realm.',
      alt:'Horsemen speaking with a Han commander in the valley near Xingyang',
      brief:'At Pengcheng, Xiang Yu had the finest troops in the land. The hardest question my title leaves me with is why he lost.',
      paragraphs:[
        'The first person to give me trouble with this title was Xiang Yu.',
        'Mingqiang and I were talking on 山河春秋与故人 about why China’s unification so often proceeded from north to south. We soon came to Mencius and his belief that a just ruler attracts allies. Read to the last page and you can always go back and find reasons why people rallied to the winner. What if we closed the book just after the battle of Pengcheng?',
        'Before marching east, Liu Bang held three days of mourning at Luoyang for the murdered Righteous Emperor. He sent envoys to denounce Xiang Yu for ordering the death of the ruler the lords had jointly chosen. The grievance was real. Who would march with Liu Bang to avenge it?',
        'In his account of Liu Bang, Sima Qian uses a startling verb for the way he brought the troops of five lords to Pengcheng. He writes 劫, to coerce. How many men on Liu Bang’s side had little choice about being there?',
        'In his account of Xiang Yu, the historian gives Liu Bang 560,000 men and Xiang Yu just 30,000 picked troops returning from Qi. The numbers are hard to verify. What stays with me is the half day. The fighting began at dawn. By noon the Han army had broken. The lords deserted Han for Chu.',
        'Between dawn and noon, neither the dead emperor’s identity nor his murderer’s had changed. The lords had just seen who could drive whom out of Pengcheng.',
        'Sometimes the victory comes first. The allies follow.',
        'Which brings me to the second half of my title. If those men at Pengcheng didn’t constitute a great army, who did? By my reckoning, Xiang Yu should have won the realm.',
        'Turn the page. At Xingyang the scattered Han troops began to reassemble. Xiao He sent reinforcements from Guanzhong. With Chu cavalry closing in, the army needed someone to lead its horsemen. Everyone recommended Li Bi and Luo Jia. Both had ridden for Qin. Just as Liu Bang was about to appoint them, they voiced a fear that the troops would distrust them because of their origins.',
        'Everyone recommended them. The men themselves feared no one would follow. How could both be true?',
        'Around a table I might put your name forward as the best horseman we had. Tomorrow, in the field, would I stake my life on your order?',
        'The veterans asked Liu Bang to choose a skilled rider from his own circle. He chose Guan Ying, with Li Bi and Luo Jia as his two officers. Together they defeated the Chu cavalry east of Xingyang.',
        'Qin was gone. The skills its riders had spent years acquiring were already serving Han. Now when I look at a map of the north and south, I wonder about the men who spent year after year fighting on the frontier. Whose orders would they follow when the country fell apart?',
        'One more man was far from the field. After the war, as the victors argued over honours, they counted seventy wounds on Cao Shen’s body. The man who spoke for Xiao He counted Liu Bang’s defeats instead. Again and again, before a summons could go out, troops were on their way from Guanzhong. Grain, too, had to reach Xingyang.',
        'You could see the seventy wounds. Had Xiao He failed just once to send men and food, the next battle might never have happened. Where would you look for a scar to show that?',
        'The word I linger over in the Chinese title is 得, to acquire. Who trained the men? Who could call them back after a rout? Who could trust yesterday’s enemy to lead his own men into battle tomorrow?',
        'Mencius wrote of a city with high walls and ample grain whose defenders walked away. At Xingyang I too find myself thinking about who left and who stayed. The lords left. Two men from Qin stayed.'
      ]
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
    id:'a-light', section:'making', image:'lake', archive:true,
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
