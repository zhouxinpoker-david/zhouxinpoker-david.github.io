// Each entry has Chinese and English copy. The homepage, full articles and profile share it.
export const identity = {
  account: 'zhouxinpoker-david',
  project: 'https://github.com/stillisle/still-isle-starter',
  island: 'https://stillisle.org/',
  x: 'https://x.com/zhouxin2408'
};

export const categories = {
  business: ['论经', 'Business'],
  history: ['读史', 'History'],
  making: ['造物', 'Making']
};

export const stories = [
  {
    id:'lemonade', section:'business', image:'lemon', tool:true,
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
    id:'charcoal', section:'history', image:'winter',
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
