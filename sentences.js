/* ============================================================
   sentences.js — 场景句库（可直接编辑本文件扩展场景 / 句子）
   加载方式：index.html 通过 <script src="sentences.js"> 引入。
   数据结构：window.SENTENCE_BANK[sceneKey] = { name, icon, sentences:[{en, zh}] }
   - sceneKey 唯一即可，新增场景会自动出现在「计划」页场景统计中。
   - 句子按顺序学习；学完一轮后自动循环并重新排期。
   ============================================================ */
(function () {
  'use strict';

  const BANK = {
    greeting: {
      name: '打招呼',
      icon: '👋',
      sentences: [
        { en: 'Hey, how is it going?', zh: '嘿，最近怎么样？' },
        { en: 'Good morning! Did you sleep well?', zh: '早上好！睡得好吗？' },
        { en: 'Long time no see. How have you been?', zh: '好久不见，你最近还好吗？' },
        { en: 'Nice to meet you. I have heard a lot about you.', zh: '很高兴认识你，我听说过你很多事。' },
        { en: 'How was your weekend?', zh: '周末过得怎么样？' },
        { en: 'I am doing great, thanks for asking.', zh: '我挺好的，谢谢关心。' },
        { en: 'Sorry, I did not catch your name.', zh: '不好意思，我没听清你的名字。' },
        { en: 'It was really nice talking to you.', zh: '和你聊天真的很开心。' },
        { en: 'Let us catch up sometime soon.', zh: '我们改天好好聊聊。' },
        { en: 'Take care and see you around.', zh: '保重，回头见。' },
        { en: 'What have you been up to lately?', zh: '你最近在忙什么？' },
        { en: 'I am off today, just enjoying the day.', zh: '我今天休息，就想放松一下。' }
      ]
    },
    shopping: {
      name: '购物',
      icon: '🛍️',
      sentences: [
        { en: 'How much does this cost?', zh: '这个多少钱？' },
        { en: 'Can I try this on?', zh: '我可以试穿一下吗？' },
        { en: 'Do you have this in a bigger size?', zh: '这个有大一号的吗？' },
        { en: 'I am just looking, thank you.', zh: '我随便看看，谢谢。' },
        { en: 'Could you give me a discount?', zh: '能给我打个折吗？' },
        { en: 'I want to buy coffee, where is the counter?', zh: '我想买咖啡，柜台在哪里？' },
        { en: 'Where is the charger for this phone?', zh: '这个手机的充电器在哪儿？' },
        { en: 'Can I pay by card?', zh: '我可以刷卡吗？' },
        { en: 'Do you have any other colors?', zh: '你们有别的颜色吗？' },
        { en: 'I will take this one.', zh: '我要这个。' },
        { en: 'Can I get a receipt, please?', zh: '能给我一张收据吗？' },
        { en: 'Is this on sale?', zh: '这个在打折吗？' }
      ]
    },
    directions: {
      name: '问路',
      icon: '🧭',
      sentences: [
        { en: 'Excuse me, how do I get to the subway station?', zh: '打扰一下，地铁站怎么走？' },
        { en: 'Is it far from here?', zh: '离这里远吗？' },
        { en: 'How long does it take to walk there?', zh: '走过去要多久？' },
        { en: 'Can you show me on the map?', zh: '你能在地图上指给我看吗？' },
        { en: 'Turn left at the traffic light.', zh: '在红绿灯处左转。' },
        { en: 'Go straight and you will see it on your right.', zh: '直走，你会看到它在你右手边。' },
        { en: 'Which bus should I take?', zh: '我应该坐哪路公交？' },
        { en: 'I think I am lost.', zh: '我好像迷路了。' },
        { en: 'Is there a restroom nearby?', zh: '附近有洗手间吗？' },
        { en: 'Could you repeat that, please?', zh: '你能再说一遍吗？' },
        { en: 'Thanks a lot for your help.', zh: '非常感谢你的帮助。' },
        { en: 'Can I get there on foot?', zh: '我可以走路去那里吗？' }
      ]
    },
    restaurant: {
      name: '餐厅',
      icon: '🍜',
      sentences: [
        { en: 'A table for two, please.', zh: '两位，谢谢。' },
        { en: 'Can I see the menu, please?', zh: '能给我看看菜单吗？' },
        { en: 'What do you recommend?', zh: '你推荐什么？' },
        { en: 'I would like a cup of coffee.', zh: '我想要一杯咖啡。' },
        { en: 'Could I have this without onions?', zh: '这个可以不要洋葱吗？' },
        { en: 'Is this dish spicy?', zh: '这道菜辣吗？' },
        { en: 'The food is delicious.', zh: '食物很好吃。' },
        { en: 'Could we get the bill, please?', zh: '能给我们结账吗？' },
        { en: 'Can I pay separately?', zh: '我们可以分开付吗？' },
        { en: 'Do you have vegetarian options?', zh: '你们有素食选项吗？' },
        { en: 'I am allergic to peanuts.', zh: '我对花生过敏。' },
        { en: 'Could I have some water, please?', zh: '能给我一些水吗？' }
      ]
    },
    airport: {
      name: '机场',
      icon: '✈️',
      sentences: [
        { en: 'Where is the check-in counter?', zh: '值机柜台在哪里？' },
        { en: 'I would like to check in for my flight.', zh: '我想办理登机手续。' },
        { en: 'Can I have a window seat, please?', zh: '能给我一个靠窗的座位吗？' },
        { en: 'How many bags can I check in?', zh: '我可以托运几件行李？' },
        { en: 'Which gate is my flight?', zh: '我的航班在哪个登机口？' },
        { en: 'What time does boarding start?', zh: '什么时候开始登机？' },
        { en: 'My flight has been delayed.', zh: '我的航班延误了。' },
        { en: 'Where can I claim my baggage?', zh: '我在哪里取行李？' },
        { en: 'Here is my passport and ticket.', zh: '这是我的护照和机票。' },
        { en: 'I am flying to Shanghai.', zh: '我要飞往上海。' },
        { en: 'Is this the line for security?', zh: '这是安检的队伍吗？' },
        { en: 'Could you help me with my luggage?', zh: '你能帮我拿一下行李吗？' }
      ]
    },
    daily: {
      name: '日常闲聊',
      icon: '💬',
      sentences: [
        { en: 'What do you usually do after work?', zh: '你下班后通常做什么？' },
        { en: 'I am really into hiking these days.', zh: '我最近很喜欢徒步。' },
        { en: 'The weather is lovely today.', zh: '今天天气真好。' },
        { en: 'I could not agree more.', zh: '我完全同意。' },
        { en: 'That sounds like a lot of fun.', zh: '听起来很有意思。' },
        { en: 'I am a bit tired today.', zh: '我今天有点累。' },
        { en: 'Let me get this straight.', zh: '让我把这件事弄清楚。' },
        { en: 'No worries, take your time.', zh: '别担心，慢慢来。' },
        { en: 'Could you tell me where the charger is?', zh: '你能告诉我充电器在哪儿吗？' },
        { en: 'I am off today, so I can relax.', zh: '我今天不上班，可以放松一下。' },
        { en: 'I want to buy coffee before work.', zh: '我想在上班前买杯咖啡。' },
        { en: 'It is just around the corner.', zh: '就在拐角处。' }
      ]
    }
  };

  window.SENTENCE_BANK = BANK;
})();
