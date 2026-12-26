'use strict';

// Curated zero-awkwardness crowd prompt decks for Stand Up Crowd.
// Each deck has 28 regular cards (112 total per language) + 12 finale showdown cards.
// Prompts are action-neutral condition statements so both Elimination and Bingo modes
// can render unambiguous action badges & instructions dynamically.
// Entry format: [action, text] where action is 'stand' | 'sit' | 'stay' | 'finale'.
const CROWD_DECK_IDS = ['icebreaker', 'banquet', 'friends', 'family'];

const CROWD_PROMPTS = {
  'zh-TW': {
    icebreaker: [
      ['sit', '今天出門有穿襪子，而且顏色不是純黑也不是純白'],
      ['stay', '今天有吃早餐，而且裡面有蛋'],
      ['stand', '手機現在電量低於 60%'],
      ['sit', '今年曾經忘記帶鑰匙或門禁卡出門'],
      ['stay', '平常喝飲料固定點「無糖」或「微糖」'],
      ['stand', '此刻身上有帶衛生紙或濕紙巾'],
      ['sit', '今天早上鬧鐘響了超過三次才起床'],
      ['stay', '這輩子曾經在捷運、公車或火車上坐過站'],
      ['stand', '名字裡有「三點水」或「草字頭」部首'],
      ['sit', '平常睡覺前最後一件事是滑手機'],
      ['stay', '今天來到現場的交通時間超過 30 分鐘'],
      ['stand', '現在包包或口袋裡有一支筆'],
      ['sit', '這一年內曾經去過電影院看電影'],
      ['stay', '曾經自己一個人去餐廳吃飯而且覺得很自在'],
      ['stand', '手機桌面上的未讀通知超過 99 則'],
      ['sit', '吃麵或吃湯料理喜歡加香菜'],
      ['stay', '吃咖哩飯「一定要把醬拌勻」派'],
      ['stand', '今年有學到一項新技能或新興趣'],
      ['sit', '此刻穿著白色上衣或白色鞋子'],
      ['stay', '曾經連續三天喝同一間店的飲料'],
      ['stand', '出生月份是單數月（1、3、5、7、9、11 月）'],
      ['sit', '手機相簿裡目前有超過 1,000 張照片'],
      ['stay', '出門旅行習慣提早整理好行李、不是前一晚才收'],
      ['stand', '此刻有戴眼鏡、隱形眼鏡或手錶'],
      ['sit', '曾經網購拆開包裹時，完全忘記自己買過什麼'],
      ['stay', '平常遇到樓梯跟手扶梯時，會優先選樓梯'],
      ['stand', '喜歡喝冰飲勝過熱飲（連冬天也是）'],
      ['sit', '今天是你第一次來到這個場地']
    ],
    banquet: [
      ['sit', '今年工作時曾把檔案命名成「最終版_v2_真的最後」類似風格'],
      ['stay', '今天來到這裡前，有先喝掉一杯咖啡或茶'],
      ['stand', '電腦或手機瀏覽器此刻開了超過 10 個分頁'],
      ['sit', '今年開會時曾經忘記開麥克風就講了超過 5 秒'],
      ['stay', '午休時間曾經真的趴在桌上睡超過 15 分鐘'],
      ['stand', '桌面整理得很乾淨，而且螢幕保護貼沒有裂痕'],
      ['sit', '今年曾傳訊息到群組，發現傳錯地方立刻收回'],
      ['stay', '辦公桌或包包裡常備護手霜、薄荷糖或維他命'],
      ['stand', '今年有搭過高鐵出差或旅行'],
      ['sit', '今年下班後曾對自己說「今天早點睡」，結果還是撐過半夜'],
      ['stay', '公司制服或識別證此刻還帶在身上'],
      ['stand', '對 Excel 或試算表快捷鍵至少會用三個以上'],
      ['sit', '今年曾經把郵件寄出去才發現忘記附檔'],
      ['stay', '平常午餐會先想好要吃什麼，不用糾結超過 5 分鐘'],
      ['stand', '今年曾經幫同事代訂過下午茶或飲料'],
      ['sit', '手機或電腦桌布超過一年沒有換過'],
      ['stay', '平常信箱裡「沒有任何未讀信件」'],
      ['stand', '此刻身上有黑色單品（衣服、褲子、包或鞋皆算）'],
      ['sit', '今年曾在電梯裡跟人對到眼，卻突然想不起對方名字'],
      ['stay', '參加活動時習慣提早 5 分鐘以上到場'],
      ['stand', '今年曾經吃過超商或超市的即期友善折扣食物'],
      ['sit', '今年曾經在下雨天出門忘記帶傘，最後淋雨回家'],
      ['stay', '這週有運動或散步超過 30 分鐘兩次以上'],
      ['stand', '手機此刻開啟「靜音或震動模式」'],
      ['sit', '開線上會議時，畫面背景曾有意外路過的家人或寵物'],
      ['stay', '今天坐定之前，已經跟同桌三位以上的人聊過天'],
      ['stand', '今年曾經在午休時間偷偷網購下單'],
      ['sit', '此刻皮夾或卡夾裡有一張發票或收據還沒整理']
    ],
    friends: [
      ['sit', '今年曾經半夜兩點後才睡，而且隔天還是要早起'],
      ['stay', '今年曾經自己親手煮過宵夜（泡泡麵加蛋也算！）'],
      ['stand', '吃鹹酥雞一定會點甜不辣或四季豆'],
      ['sit', '手機裡裝了超過 3 個外送或訂餐 App'],
      ['stay', '曾經為了排一間美食名店，甘願等超過 40 分鐘'],
      ['stand', '去 KTV 每次都會搶先點一首「熱場必唱曲」'],
      ['sit', '曾經追一部劇看到忘記時間，直接看到天亮'],
      ['stay', '這輩子曾拍過「整張閉眼或糊掉」但自己超喜歡的照片'],
      ['stand', '吃火鍋一定先喝一口清湯再放肉'],
      ['sit', '喝珍奶一定會把珍珠咬到最後一顆'],
      ['stay', '今年曾經把同一首歌單曲循環聽超過 20 次'],
      ['stand', '曾經在朋友聚餐時負責「分帳、算錢或記帳」'],
      ['sit', '曾經跟朋友說「我快到了」，但其實人剛出門'],
      ['stay', '手機相簿裡有一個專屬資料夾（寵物、美食或旅遊皆算）'],
      ['stand', '吃披薩喜歡有加鳳梨（夏威夷派）'],
      ['sit', '曾經因為「怕麻煩」而寧可走到樓下買，也不想叫外送'],
      ['stay', '今年有跟朋友一起去過外縣市過夜旅行'],
      ['stand', '現在手機裡有至少一款玩了超過半年的遊戲'],
      ['sit', '曾經買了一件衣服回家，發現家裡早就有一模一樣的'],
      ['stay', '吃布丁或優格時，會把封膜上的那層也舔乾淨'],
      ['stand', '曾經在路邊被貓咪或狗狗主動走過來撒嬌'],
      ['sit', '現在口袋或包包裡有零錢（硬幣）超過 5 枚'],
      ['stay', '平常點餐很乾脆，三秒內就能決定要吃什麼'],
      ['stand', '曾經邊吃飯邊找影片，結果找了 15 分鐘飯都涼了'],
      ['sit', '曾經在百貨或大賣場試吃後，覺得不好意思於是直接買了'],
      ['stay', '這一年內有試過自己下廚做一道「以前沒做過的新菜」'],
      ['stand', '睡前有聽 Podcast、白噪音或音樂的習慣'],
      ['sit', '覺得吃薯條「沾番茄醬」是絕對標準']
    ],
    family: [
      ['sit', '今天出門穿了兩隻顏色完全一致的襪子'],
      ['stay', '小時候曾經把零用錢藏在撲滿裡捨不得花'],
      ['stand', '家裡冰箱門上現在還有貼磁鐵、便條或照片'],
      ['sit', '曾經在家裡翻箱倒櫃找眼鏡，結果發現就架在頭上'],
      ['stay', '喜歡吃甜湯圓（芝麻、花生）勝過鹹湯圓'],
      ['stand', '這週有打過電話或傳訊息給家裡長輩或小孩'],
      ['sit', '去菜市場買菜時，老闆多送一把蔥或蒜就會超開心'],
      ['stay', '過年或假日回家，一定會被問「有沒有吃飽」'],
      ['stand', '曾經在 KTV 或客廳跟著電視唱過老歌'],
      ['sit', '家裡有一個「袋子裡面裝滿一堆塑膠袋」的大袋子'],
      ['stay', '曾經親手種過花草或陽台盆栽，而且活超過一個月'],
      ['stand', '喜歡喝熱茶或溫開水勝過汽水'],
      ['sit', '曾經買了大包裝餅乾，結果家人兩天內就全部吃完'],
      ['stay', '還記得自己小學時期最好朋友的全名'],
      ['stand', '曾經在餐廳把沒吃完的美食打包回家當明天餐點'],
      ['sit', '出門習慣把手機螢幕亮度調得蠻亮'],
      ['stay', '喜歡晴朗涼爽的秋天勝過夏天或冬天'],
      ['stand', '這輩子曾經拍過全家福大合照並洗成實體照片'],
      ['sit', '吃西瓜時會習慣「挑掉所有籽」再慢慢吃'],
      ['stay', '會自己縫釦子、補線或換電池'],
      ['stand', '家裡現在留著超過十年前的舊玩具、舊書或舊照片'],
      ['sit', '看電視或追節目時，習慣把音量調成雙數或整數'],
      ['stay', '今年曾在公園或夜市買過傳統點心（豆花、紅豆餅等）'],
      ['stand', '會主動把用過的餐具或空杯子順手收去廚房'],
      ['sit', '曾經為了找遙控器把整張沙發墊都掀起來'],
      ['stay', '喜歡清晨出門散步或逛早晨市場的氣氛'],
      ['stand', '家裡有人跟你同一天生日或同一個星座'],
      ['sit', '吃飯前一定會先說一句「開動了」或招呼大家先吃']
    ],
    finale: [
      ['finale', '終極加碼：此刻在場存活者中，手機電量百分比「最低但仍有電」的人獲勝！'],
      ['finale', '終極加碼：今天出門前「最晚起床」的人獲勝！（請誠實報出時間）'],
      ['finale', '終極加碼：此刻身上帶著「面額最小硬幣」的人獲勝！（同面額比數量）'],
      ['finale', '終極加碼：昨天晚上「最晚放下手機睡覺」的人獲勝！'],
      ['finale', '終極加碼：手機相簿最新一張照片是「食物或飲料」的人直接勝出！'],
      ['finale', '終極加碼：今天來到這裡，單程交通距離「最遠」的人獲勝！'],
      ['finale', '終極加碼：現場說出今天早上「吃進的第一口食物」，最接近健康早餐的人勝出（由全場掌聲票選）！'],
      ['finale', '終極加碼：手機裡目前「未讀訊息數」最接近 100 的人獲勝！'],
      ['finale', '終極加碼：大家同時比出「石頭、布或剪刀」，贏過主持人的人全部勝出！'],
      ['finale', '終極加碼：現場數 3 秒，同時喊出自己最喜歡的宵夜，由全場最大歡呼聲決定贏家！'],
      ['finale', '終極加碼：現在包包或口袋裡「鑰匙串上東西最少但有鑰匙」的人獲勝！'],
      ['finale', '終極加碼：生日日期（只看幾號）最接近「今天幾號」的人獲勝！']
    ]
  },
  'en': {
    icebreaker: [
      ['sit', 'You are wearing socks today that are NOT plain black or plain white'],
      ['stay', 'You had breakfast today and it included eggs'],
      ['stand', 'Your phone battery is currently below 60%'],
      ['sit', 'You forgot your keys or access card at least once this year'],
      ['stay', 'You usually order drinks unsweetened or lightly sweetened'],
      ['stand', 'You have tissues or wipes in your bag or pocket right now'],
      ['sit', 'Your alarm went off more than three times before you got up today'],
      ['stay', 'You have ever missed your stop on a train, subway, or bus'],
      ['stand', 'Your first name or last name starts with A, M, S, or T'],
      ['sit', 'Scrolling your phone is the very last thing you do before sleep'],
      ['stay', 'It took you more than 30 minutes to get here today'],
      ['stand', 'You currently have a pen somewhere on you or in your bag'],
      ['sit', 'You watched a movie inside a theater within the past year'],
      ['stay', 'You genuinely enjoy dining alone at a restaurant'],
      ['stand', 'Your phone has more than 99 unread notification badges'],
      ['sit', 'You genuinely love cilantro on your food'],
      ['stay', 'You mix curry completely together before taking the first bite'],
      ['stand', 'You picked up a new skill or hobby this year'],
      ['sit', 'You are wearing a white top or white shoes right now'],
      ['stay', 'You have bought from the same drink shop three days in a row'],
      ['stand', 'Your birth month is an odd number (Jan, Mar, May, Jul, Sep, Nov)'],
      ['sit', 'Your photo library currently has more than 1,000 photos'],
      ['stay', 'You pack early for trips instead of the night before'],
      ['stand', 'You are wearing glasses, contacts, or a wristwatch right now'],
      ['sit', 'You ever opened a package and forgot what you ordered'],
      ['stay', 'You normally pick stairs over escalators when both are nearby'],
      ['stand', 'You prefer iced drinks over hot drinks even in cold weather'],
      ['sit', 'Today is your very first time visiting this venue']
    ],
    banquet: [
      ['sit', 'You named a file something like "Final_v2_REALLY_FINAL" this year'],
      ['stay', 'You already had coffee or tea before arriving today'],
      ['stand', 'You have more than 10 browser tabs open right now'],
      ['sit', 'You talked for over 5 seconds on mute during a meeting this year'],
      ['stay', 'You actually napped for 15+ minutes during a lunch break'],
      ['stand', 'Your screen protector has zero cracks right now'],
      ['sit', 'You sent a message to the wrong group chat and quickly unsent it'],
      ['stay', 'You keep hand cream, mints, or vitamins handy at work'],
      ['stand', 'You traveled by high-speed rail or flight this year'],
      ['sit', 'You promised to sleep early after work and still stayed up past midnight'],
      ['stay', 'Your work badge or company lanyard is with you today'],
      ['stand', 'You know at least three spreadsheet keyboard shortcuts by heart'],
      ['sit', 'You ever hit Send on an email and forgot the attachment'],
      ['stay', 'You decide what to eat for lunch in under 5 minutes'],
      ['stand', 'You organized a group coffee or snack order for teammates this year'],
      ['sit', 'You have kept the same phone wallpaper for more than a year'],
      ['stay', 'Your email inbox currently has zero unread messages'],
      ['stand', 'You are wearing at least one black item right now'],
      ['sit', 'You smiled at someone in an elevator while blanking on their name'],
      ['stay', 'You usually arrive at least 5 minutes early to events'],
      ['stand', 'You bought discounted near-expiry food to save money or waste'],
      ['sit', 'You got caught in the rain without an umbrella this year'],
      ['stay', 'You exercised or walked 30+ minutes at least twice this week'],
      ['stand', 'Your phone is currently on silent or vibrate mode'],
      ['sit', 'A family member or pet unexpectedly walked into your video call'],
      ['stay', 'You already chatted with three or more people at your table'],
      ['stand', 'You placed an online shopping order during a lunch break this year'],
      ['sit', 'There is an unorganized receipt in your wallet right now']
    ],
    friends: [
      ['sit', 'You stayed up past 2 a.m. this year and still had to wake up early'],
      ['stay', 'You cooked a late-night snack yourself this year'],
      ['stand', 'You always order fries or onion rings to share with friends'],
      ['sit', 'You have three or more food delivery apps installed on your phone'],
      ['stay', 'You waited over 40 minutes in line for a popular restaurant'],
      ['stand', 'You have a go-to karaoke song you always queue first'],
      ['sit', 'You binge-watched a show straight until sunrise'],
      ['stay', 'Your favorite photo of yourself is slightly blurry or eyes-closed'],
      ['stand', 'You taste the broth first before adding anything to hot pot or ramen'],
      ['sit', 'You always finish every last bit of topping in your drink'],
      ['stay', 'You played one single song on repeat over 20 times this year'],
      ['stand', 'You are usually the one splitting the bill after group dinners'],
      ['sit', 'You ever texted "Almost there!" while just walking out the door'],
      ['stay', 'Your phone has a dedicated album for food, pets, or travel'],
      ['stand', 'You genuinely enjoy pineapple on pizza'],
      ['sit', 'You walked to buy takeout just to avoid paying delivery fees'],
      ['stay', 'You took an overnight trip with friends within the past year'],
      ['stand', 'You have played the same mobile game for over six months'],
      ['sit', 'You bought clothes and realized you already owned the exact same style'],
      ['stay', 'You scrape the lid clean when opening yogurt or pudding'],
      ['stand', 'A stray cat or friendly dog walked right up to you this year'],
      ['sit', 'You currently have more than five loose coins in your pocket or bag'],
      ['stay', 'You can order from a menu in three seconds flat'],
      ['sit', 'Your food went cold while spending 15 minutes picking a video to watch'],
      ['stand', 'You ever bought something just because you tried a free sample'],
      ['stay', 'You tried cooking a brand-new recipe you had never made before'],
      ['stand', 'You listen to podcasts, rain sounds, or music to fall asleep'],
      ['sit', 'Ketchup is your non-negotiable dip for french fries']
    ],
    family: [
      ['sit', 'Both of your socks match completely today'],
      ['stay', 'You used to save pocket money in a piggy bank as a kid'],
      ['stand', 'Your fridge door still has magnets, notes, or photos on it'],
      ['sit', 'You ever searched for glasses that were sitting on your head'],
      ['stay', 'You prefer sweet desserts over savory snacks'],
      ['stand', 'You called or messaged a relative earlier this week'],
      ['sit', 'You feel weirdly happy when a market vendor throws in extra herbs'],
      ['stay', 'Family always asks "Have you eaten yet?" when you visit'],
      ['stand', 'You have ever sung along to classic songs at home with family'],
      ['sit', 'Your home has a big bag full of smaller plastic bags'],
      ['stay', 'You kept a houseplant alive for more than a month'],
      ['stand', 'You prefer warm tea or water over fizzy soda'],
      ['sit', 'Your household wiped out a giant snack bag in under two days'],
      ['stay', 'You still remember your elementary school best friend’s full name'],
      ['stand', 'You pack restaurant leftovers home for tomorrow’s meal'],
      ['sit', 'You keep your phone screen brightness cranked up high'],
      ['stay', 'Crisp autumn weather is your favorite season'],
      ['stand', 'You have a printed family group photo framed at home'],
      ['sit', 'You carefully remove every seed before biting into watermelon'],
      ['stay', 'You can sew on a button or replace tricky batteries yourself'],
      ['stand', 'You still own a toy, book, or photo from over ten years ago'],
      ['sit', 'You prefer setting TV volume to an even number or multiple of five'],
      ['stay', 'You grabbed a classic street snack at a market or park this year'],
      ['stand', 'You automatically gather empty cups and dishes to take to the kitchen'],
      ['sit', 'You flipped every sofa cushion just to find the missing remote'],
      ['stay', 'You enjoy quiet morning walks or early market runs'],
      ['stand', 'Someone in your family shares your birth month or zodiac sign'],
      ['sit', 'You always invite everyone else to dig in before eating']
    ],
    finale: [
      ['finale', 'Showdown: Among those still standing, the LOWEST phone battery percentage wins!'],
      ['finale', 'Showdown: Whoever woke up the LATEST today takes the crown!'],
      ['finale', 'Showdown: Whoever carries the smallest-denomination coin right now wins!'],
      ['finale', 'Showdown: Whoever put their phone down LAST before sleeping last night wins!'],
      ['finale', 'Showdown: If your newest camera-roll photo is food or a drink, you take it!'],
      ['finale', 'Showdown: Whoever traveled the FARTHEST distance to get here today wins!'],
      ['finale', 'Showdown: Shout your first bite of breakfast — loudest crowd applause crowns the winner!'],
      ['finale', 'Showdown: Whoever has an unread message count closest to 100 wins!'],
      ['finale', 'Showdown: Everyone plays Rock-Paper-Scissors vs. the host — beat the host to win!'],
      ['finale', 'Showdown: On 3, shout your dream late-night snack — crowd cheer decides the winner!'],
      ['finale', 'Showdown: Whoever has the FEWEST items on their keyring (minimum 1 key) wins!'],
      ['finale', 'Showdown: Whoever’s birthday day-of-month is closest to today’s date wins!']
    ]
  }
};

function getCrowdPrompts(packId, lang, customItems) {
  const bank = CROWD_PROMPTS[lang === 'zh-TW' ? 'zh-TW' : 'en'];
  const buildRegular = items => items.map((row, idx) => ({
    id: `${packId}-${idx}`,
    pack: packId,
    action: row[0],
    text: row[1]
  }));

  if (packId === 'custom') {
    return (Array.isArray(customItems) ? customItems : []).map((row, idx) => ({
      id: `custom-${idx}`,
      pack: 'custom',
      action: row.action || 'stand',
      text: row.text
    }));
  }

  if (packId === 'mix') {
    const all = [];
    for (const id of CROWD_DECK_IDS) {
      bank[id].forEach((row, idx) => {
        all.push({ id: `${id}-${idx}`, pack: id, action: row[0], text: row[1] });
      });
    }
    return all;
  }

  if (CROWD_DECK_IDS.includes(packId)) {
    return buildRegular(bank[packId]);
  }
  return buildRegular(bank.icebreaker);
}

function getFinalePrompts(lang) {
  const bank = CROWD_PROMPTS[lang === 'zh-TW' ? 'zh-TW' : 'en'];
  return bank.finale.map((row, idx) => ({
    id: `finale-${idx}`,
    pack: 'finale',
    action: 'finale',
    text: row[1]
  }));
}

function parseCustomPromptLines(raw) {
  if (typeof raw !== 'string') return [];
  const out = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let action = 'stand';
    let text = trimmed;
    const prefix = /^(stand|sit|stay|finale|站|坐|留|加碼)\s*[:：]\s*(.+)$/i.exec(trimmed);
    if (prefix) {
      const key = prefix[1].toLowerCase();
      text = prefix[2].trim();
      if (key === 'sit' || key === '坐') action = 'sit';
      else if (key === 'stay' || key === '留') action = 'stay';
      else if (key === 'finale' || key === '加碼') action = 'finale';
      else action = 'stand';
    } else if (/請坐下|sit down/i.test(text)) {
      action = 'sit';
    } else if (/繼續站著|留著|stay standing/i.test(text)) {
      action = 'stay';
    }
    if (text) out.push({ action, text: text.slice(0, 180) });
  }
  return out;
}

if (typeof module !== 'undefined') {
  module.exports = { CROWD_DECK_IDS, CROWD_PROMPTS, getCrowdPrompts, getFinalePrompts, parseCustomPromptLines };
}
