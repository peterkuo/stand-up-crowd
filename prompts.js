'use strict';

// Curated zero-awkwardness crowd prompt decks for Stand Up Crowd.
// Each deck has 28 regular cards (112 total per language) + 12 finale showdown cards.
// Entry format: [action, text] where action is 'stand' | 'sit' | 'stay' | 'finale'.
const CROWD_DECK_IDS = ['icebreaker', 'banquet', 'friends', 'family'];

const CROWD_PROMPTS = {
  'zh-TW': {
    icebreaker: [
      ['sit', '今天出門有穿襪子，而且顏色不是純黑也不是純白的人，請坐下'],
      ['stay', '今天有吃早餐，而且裡面有蛋的人，請繼續站著'],
      ['stand', '手機現在電量低於 60% 的人，請站起來'],
      ['sit', '今年曾經忘記帶鑰匙或門禁卡出門的人，請坐下'],
      ['stay', '平常喝飲料固定點「無糖」或「微糖」的人，請繼續站著'],
      ['stand', '此刻身上有帶衛生紙或濕紙巾的人，請站起來'],
      ['sit', '今天早上鬧鐘響了超過三次才起床的人，請坐下'],
      ['stay', '這輩子曾經在捷運、公車或火車上坐過站的人，請繼續站著'],
      ['stand', '名字裡有「三點水」或「草字頭」部首的人，請站起來'],
      ['sit', '平常睡覺前最後一件事是滑手機的人，請坐下'],
      ['stay', '今天來到現場的交通時間超過 30 分鐘的人，請繼續站著'],
      ['stand', '現在包包或口袋裡有一支筆的人，請站起來'],
      ['sit', '這一年內曾經去過電影院看電影的人，請坐下'],
      ['stay', '曾經自己一個人去餐廳吃飯覺得很自在的人，請繼續站著'],
      ['stand', '手機桌面上的未讀通知超過 99 則的人，請站起來'],
      ['sit', '喜歡香菜的人，請先坐下（反對派留著！）'],
      ['stay', '吃咖哩飯「一定要把醬拌勻」派的人，請繼續站著'],
      ['stand', '今年有學到一項新技能或新興趣的人，請站起來'],
      ['sit', '此刻穿著白色上衣或白色鞋子的人，請坐下'],
      ['stay', '曾經連續三天喝同一間店的飲料的人，請繼續站著'],
      ['stand', '出生月份是單數月（1、3、5、7、9、11 月）的人，請站起來'],
      ['sit', '手機相簿裡目前有超過 1,000 張照片的人，請坐下'],
      ['stay', '出門旅行習慣提早整理好行李、不是前一晚才收的人，請繼續站著'],
      ['stand', '有戴眼鏡、隱形眼鏡或手錶的人，請站起來'],
      ['sit', '曾經在網路上買東西，結果拆開完全忘記自己買過什麼的人，請坐下'],
      ['stay', '平常遇到樓梯跟手扶梯時，會優先選樓梯的人，請繼續站著'],
      ['stand', '喜歡喝冰飲勝過熱飲（連冬天也是）的人，請站起來'],
      ['sit', '今天現場是你第一次來到這個場地的人，請坐下']
    ],
    banquet: [
      ['sit', '今年工作時曾經把檔案命名成「最終版_v2_真的最後」類似風格的人，請坐下'],
      ['stay', '今天來到這裡前，有先喝掉一杯咖啡或茶的人，請繼續站著'],
      ['stand', '電腦或手機瀏覽器此刻開了超過 10 個分頁的人，請站起來'],
      ['sit', '今年開會時曾經忘記開麥克風就講了超過 5 秒的人，請坐下'],
      ['stay', '午休時間曾經真的趴在桌上睡超過 15 分鐘的人，請繼續站著'],
      ['stand', '桌面整理得非常乾淨、螢幕保護貼沒有裂痕的人，請站起來'],
      ['sit', '今年曾經傳訊息到群組，結果發現傳錯地方立刻收回的人，請坐下'],
      ['stay', '辦公桌或包包裡常備護手霜、薄荷糖或維他命的人，請繼續站著'],
      ['stand', '今年有搭過高鐵出差或旅行的人，請站起來'],
      ['sit', '今年下班後曾經對自己說「今天早點睡」，結果還是撐過半夜的人，請坐下'],
      ['stay', '公司制服或識別證此刻還帶在身上的人，請繼續站著'],
      ['stand', '對 Excel 或試算表快捷鍵至少會用三個以上的人，請站起來'],
      ['sit', '今年曾經把郵件寄出去才發現忘記附檔的人，請坐下'],
      ['stay', '平常午餐會先想好「今天要吃什麼」，不用糾結超過 5 分鐘的人，請繼續站著'],
      ['stand', '今年曾經幫同事代訂過下午茶或飲料的人，請站起來'],
      ['sit', '手機或電腦桌布超過一年沒有換過的人，請坐下'],
      ['stay', '平常信箱裡「沒有任何未讀信件」的人，請繼續站著'],
      ['stand', '此刻身上有黑色單品（衣服、褲子、包或鞋皆算）的人，請站起來'],
      ['sit', '今年曾經在電梯裡跟人對到眼，卻突然想不起對方名字的人，請坐下'],
      ['stay', '參加活動時習慣提早 5 分鐘以上到場的人，請繼續站著'],
      ['stand', '今年曾經吃過超商或超市的即期友善折扣食物的人，請站起來'],
      ['sit', '今年曾經在下雨天出門卻忘記帶傘，最後淋雨回家的人，請坐下'],
      ['stay', '這週有運動或散步超過 30 分鐘兩次以上的人，請繼續站著'],
      ['stand', '手機此刻開啟「靜音或震動模式」的人，請站起來'],
      ['sit', '曾經開線上會議時，畫面背景有意外路過的家人或寵物的人，請坐下'],
      ['stay', '今天坐在目前位置之前，已經跟同桌三位以上的人聊過天的人，請繼續站著'],
      ['stand', '今年曾經在午休時間偷偷網購下單的人，請站起來'],
      ['sit', '此刻皮夾或卡夾裡有一張發票或收據還沒整理的人，請坐下']
    ],
    friends: [
      ['sit', '今年曾經半夜兩點後才睡，而且隔天還是要早起的人，請坐下'],
      ['stay', '今年曾經自己親手煮過宵夜（泡泡麵加蛋也算！）的人，請繼續站著'],
      ['stand', '吃鹹酥雞一定會點甜不辣或四季豆的人，請站起來'],
      ['sit', '手機裡裝了超過 3 個外送或訂餐 App 的人，請坐下'],
      ['stay', '曾經為了排一間美食名店，甘願等超過 40 分鐘的人，請繼續站著'],
      ['stand', '去 KTV 每次都會搶先點一首「熱場必唱曲」的人，請站起來'],
      ['sit', '曾經追一部劇看到忘記時間，直接看到天亮的人，請坐下'],
      ['stay', '這輩子曾經拍過「整張閉眼或糊掉」但自己超喜歡的照片的人，請繼續站著'],
      ['stand', '吃火鍋一定先喝一口清湯再放肉的人，請站起來'],
      ['sit', '喝珍奶一定會咬珍珠咬到嘴巴酸的人，請坐下'],
      ['stay', '今年曾經把同一首歌單曲循環聽超過 20 次的人，請繼續站著'],
      ['stand', '曾經在朋友聚餐時負責「分帳、算錢或記帳」的人，請站起來'],
      ['sit', '曾經跟朋友說「我快到了」，但其實人剛出門的人，請坐下'],
      ['stay', '手機相簿裡有一個專屬資料夾（寵物、美食、旅遊皆算）的人，請繼續站著'],
      ['stand', '吃披薩喜歡有加鳳梨（夏威夷派）的人，請站起來'],
      ['sit', '曾經因為「怕麻煩」而寧可走到樓下買，也不想叫外送的人，請坐下'],
      ['stay', '今年有跟朋友一起去過外縣市過夜旅行的人，請繼續站著'],
      ['stand', '現在手機裡有至少一款玩了超過半年的遊戲的人，請站起來'],
      ['sit', '曾經買了一件衣服回家，結果發現家裡早就有一模一樣的人，請坐下'],
      ['stay', '吃布丁或優格時，會把封膜上的那層也舔乾淨的人，請繼續站著'],
      ['stand', '曾經在路邊被貓咪或狗狗主動走過來撒嬌的人，請站起來'],
      ['sit', '現在口袋或包包裡有零錢（硬幣）超過 5 枚的人，請坐下'],
      ['stay', '平常點餐很乾脆、三秒內就能決定要吃什麼的人，請繼續站著'],
      ['stand', '曾經邊吃飯邊看影片，結果影片找了 15 分鐘飯都涼了的人，請站起來'],
      ['sit', '曾經在百貨公司或大賣場試吃後，覺得不好意思於是直接買了的人，請坐下'],
      ['stay', '這一年內有試過自己下廚做一道「以前沒做過的新菜」的人，請繼續站著'],
      ['stand', '睡前有聽 Podcast、白噪音或音樂習慣的人，請站起來'],
      ['sit', '覺得吃薯條「沾番茄醬」是絕對標準的人，請坐下']
    ],
    family: [
      ['sit', '今天出門穿了兩隻顏色完全一致的襪子的人，請坐下'],
      ['stay', '小時候曾經把零用錢藏在撲滿裡捨不得花的人，請繼續站著'],
      ['stand', '家裡冰箱門上現在還有貼磁鐵、便條或照片的人，請站起來'],
      ['sit', '曾經在家裡翻箱倒櫃找眼鏡，結果發現就架在頭上的人，請坐下'],
      ['stay', '喜歡吃甜湯圓（芝麻、花生）勝過鹹湯圓的人，請繼續站著'],
      ['stand', '這週有打過電話或傳訊息給家裡長輩或小孩的人，請站起來'],
      ['sit', '曾經去菜市場買菜，因為老闆多送一把蔥或蒜就超開心的人，請坐下'],
      ['stay', '過年或假日回家，一定會被問「有沒有吃飽」的人，請繼續站著'],
      ['stand', '曾經在 KTV 或客廳跟著電視唱過老歌的人，請站起來'],
      ['sit', '家裡有一個「袋子裡面裝滿一堆塑膠袋」的大袋子的人，請坐下'],
      ['stay', '曾經親手種過花花草草或陽台盆栽而且活超過一個月的人，請繼續站著'],
      ['stand', '喜歡喝熱茶或溫開水勝過汽水的人，請站起來'],
      ['sit', '曾經因為買了大包裝餅乾，結果家人兩天內就全部吃完的人，請坐下'],
      ['stay', '還記得自己小學時期最好朋友的全名的人，請繼續站著'],
      ['stand', '曾經在餐廳把沒吃完的美食打包回家當明天餐點的人，請站起來'],
      ['sit', '出門習慣把手機螢幕亮度調得蠻亮的人，請坐下'],
      ['stay', '喜歡晴朗涼爽的秋天勝過夏天或冬天的人，請繼續站著'],
      ['stand', '這輩子曾經拍過全家福大合照並洗成實體照片的人，請站起來'],
      ['sit', '吃西瓜時會習慣「挑掉所有籽」再慢慢吃的人，請坐下'],
      ['stay', '會自己縫釦子、補線或換電池的人，請繼續站著'],
      ['stand', '家裡現在有留著超過十年前的舊玩具、舊書或舊照片的人，請站起來'],
      ['sit', '看電視或追節目時，習慣把音量調成雙數或整數的人，請坐下'],
      ['stay', '今年曾經在公園或夜市裡買過傳統點心（豆花、紅豆餅等）的人，請繼續站著'],
      ['stand', '會主動把用過的餐具或空杯子順手收去廚房的人，請站起來'],
      ['sit', '曾經為了找遙控器把整張沙發墊都掀起來的人，請坐下'],
      ['stay', '喜歡清晨出門散步或逛早晨市場氣氛的人，請繼續站著'],
      ['stand', '家裡有人跟你同一天生日或同一個星座的人，請站起來'],
      ['sit', '吃飯前一定會先說一句「開動了」或招呼大家先吃的人，請坐下']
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
      ['sit', 'Sit down if you are wearing socks today that are NOT plain black or plain white'],
      ['stay', 'Stay standing if you had breakfast today and it included eggs'],
      ['stand', 'Stand up if your phone battery is currently below 60%'],
      ['sit', 'Sit down if you forgot your keys or access card at least once this year'],
      ['stay', 'Stay standing if you usually order drinks unsweetened or lightly sweetened'],
      ['stand', 'Stand up if you have tissues or wipes in your bag or pocket right now'],
      ['sit', 'Sit down if your alarm went off more than three times before you got up today'],
      ['stay', 'Stay standing if you have ever missed your stop on a train, subway, or bus'],
      ['stand', 'Stand up if your first name or last name starts with A, M, S, or T'],
      ['sit', 'Sit down if scrolling your phone is the very last thing you do before sleep'],
      ['stay', 'Stay standing if it took you more than 30 minutes to get here today'],
      ['stand', 'Stand up if you currently have a pen somewhere on you or in your bag'],
      ['sit', 'Sit down if you watched a movie inside a theater within the past year'],
      ['stay', 'Stay standing if you genuinely enjoy dining alone at a restaurant'],
      ['stand', 'Stand up if your phone has more than 99 unread notification badges'],
      ['sit', 'Sit down if you love cilantro (coriander skeptics stay up!)'],
      ['stay', 'Stay standing if you mix curry completely together before taking the first bite'],
      ['stand', 'Stand up if you picked up a new skill or hobby this year'],
      ['sit', 'Sit down if you are wearing a white top or white shoes right now'],
      ['stay', 'Stay standing if you have bought from the same drink shop three days in a row'],
      ['stand', 'Stand up if your birth month is an odd number (Jan, Mar, May, Jul, Sep, Nov)'],
      ['sit', 'Sit down if your photo library currently has more than 1,000 photos'],
      ['stay', 'Stay standing if you pack early for trips instead of the night before'],
      ['stand', 'Stand up if you are wearing glasses, contacts, or a wristwatch right now'],
      ['sit', 'Sit down if you ever opened a package and forgot what you ordered'],
      ['stay', 'Stay standing if you normally pick stairs over escalators when both are nearby'],
      ['stand', 'Stand up if you prefer iced drinks over hot drinks even in cold weather'],
      ['sit', 'Sit down if today is your very first time visiting this venue']
    ],
    banquet: [
      ['sit', 'Sit down if you named a file something like "Final_v2_REALLY_FINAL" this year'],
      ['stay', 'Stay standing if you already had coffee or tea before arriving today'],
      ['stand', 'Stand up if you have more than 10 browser tabs open right now'],
      ['sit', 'Sit down if you talked for over 5 seconds on mute during a meeting this year'],
      ['stay', 'Stay standing if you actually napped for 15+ minutes during a lunch break'],
      ['stand', 'Stand up if your screen protector has zero cracks right now'],
      ['sit', 'Sit down if you sent a message to the wrong group chat and quickly unsent it'],
      ['stay', 'Stay standing if you keep hand cream, mints, or vitamins handy at work'],
      ['stand', 'Stand up if you traveled by high-speed rail or flight this year'],
      ['sit', 'Sit down if you promised to sleep early after work and still stayed up past midnight'],
      ['stay', 'Stay standing if your work badge or company lanyard is with you today'],
      ['stand', 'Stand up if you know at least three spreadsheet keyboard shortcuts by heart'],
      ['sit', 'Sit down if you ever hit Send on an email and forgot the attachment'],
      ['stay', 'Stay standing if you decide what to eat for lunch in under 5 minutes'],
      ['stand', 'Stand up if you organized a group coffee or snack order for teammates this year'],
      ['sit', 'Sit down if you have kept the same phone wallpaper for more than a year'],
      ['stay', 'Stay standing if your email inbox currently has zero unread messages'],
      ['stand', 'Stand up if you are wearing at least one black item right now'],
      ['sit', 'Sit down if you smiled at someone in an elevator while blanking on their name'],
      ['stay', 'Stay standing if you usually arrive at least 5 minutes early to events'],
      ['stand', 'Stand up if you bought discounted near-expiry food to save money or waste'],
      ['sit', 'Sit down if you got caught in the rain without an umbrella this year'],
      ['stay', 'Stay standing if you exercised or walked 30+ minutes at least twice this week'],
      ['stand', 'Stand up if your phone is currently on silent or vibrate mode'],
      ['sit', 'Sit down if a family member or pet unexpectedly walked into a video call'],
      ['stay', 'Stay standing if you already chatted with three or more people at your table'],
      ['stand', 'Stand up if you placed an online shopping order during a lunch break this year'],
      ['sit', 'Sit down if there is an unorganized receipt in your wallet right now']
    ],
    friends: [
      ['sit', 'Sit down if you stayed up past 2 a.m. this year and still had to wake up early'],
      ['stay', 'Stay standing if you cooked a late-night snack yourself this year'],
      ['stand', 'Stand up if you always order fries or onion rings to share with friends'],
      ['sit', 'Sit down if you have three or more food delivery apps installed on your phone'],
      ['stay', 'Stay standing if you waited over 40 minutes in line for a popular restaurant'],
      ['stand', 'Stand up if you have a go-to karaoke song you always queue first'],
      ['sit', 'Sit down if you binge-watched a show straight until sunrise'],
      ['stay', 'Stay standing if your favorite photo of yourself is slightly blurry or eyes-closed'],
      ['stand', 'Stand up if you taste the broth first before adding anything to hot pot or ramen'],
      ['sit', 'Sit down if you always finish every last bit of topping in your drink'],
      ['stay', 'Stay standing if you played one single song on repeat over 20 times this year'],
      ['stand', 'Stand up if you are usually the one splitting the bill after group dinners'],
      ['sit', 'Sit down if you ever texted "Almost there!" while just walking out the door'],
      ['stay', 'Stay standing if your phone has a dedicated album for food, pets, or travel'],
      ['stand', 'Stand up if you genuinely enjoy pineapple on pizza'],
      ['sit', 'Sit down if you walked to buy takeout just to avoid paying delivery fees'],
      ['stay', 'Stay standing if you took an overnight trip with friends within the past year'],
      ['stand', 'Stand up if you have played the same mobile game for over six months'],
      ['sit', 'Sit down if you bought clothes and realized you already owned the exact same style'],
      ['stay', 'Stay standing if you scrape the lid clean when opening yogurt or pudding'],
      ['stand', 'Stand up if a stray cat or friendly dog walked right up to you this year'],
      ['sit', 'Sit down if you currently have more than five loose coins in your pocket or bag'],
      ['stay', 'Stay standing if you can order from a menu in three seconds flat'],
      ['sit', 'Sit down if your food went cold while spending 15 minutes picking a video to watch'],
      ['stand', 'Stand up if you ever bought something just because you tried a free sample'],
      ['stay', 'Stay standing if you tried cooking a brand-new recipe you had never made before'],
      ['stand', 'Stand up if you listen to podcasts, rain sounds, or music to fall asleep'],
      ['sit', 'Sit down if ketchup is your non-negotiable dip for french fries']
    ],
    family: [
      ['sit', 'Sit down if both of your socks match completely today'],
      ['stay', 'Stay standing if you used to save pocket money in a piggy bank as a kid'],
      ['stand', 'Stand up if your fridge door still has magnets, notes, or photos on it'],
      ['sit', 'Sit down if you ever searched for glasses that were sitting on your head'],
      ['stay', 'Stay standing if you prefer sweet desserts over savory snacks'],
      ['stand', 'Stand up if you called or messaged a relative earlier this week'],
      ['sit', 'Sit down if you feel weirdly happy when a market vendor throws in extra herbs'],
      ['stay', 'Stay standing if family always asks "Have you eaten yet?" when you visit'],
      ['stand', 'Stand up if you have ever sung along to classic songs at home with family'],
      ['sit', 'Sit down if your home has a big bag full of smaller plastic bags'],
      ['stay', 'Stay standing if you kept a houseplant alive for more than a month'],
      ['stand', 'Stand up if you prefer warm tea or water over fizzy soda'],
      ['sit', 'Sit down if your household wiped out a giant snack bag in under two days'],
      ['stay', 'Stay standing if you still remember your elementary school best friend’s full name'],
      ['stand', 'Stand up if you pack restaurant leftovers home for tomorrow’s meal'],
      ['sit', 'Sit down if you keep your phone screen brightness cranked up high'],
      ['stay', 'Stay standing if crisp autumn weather is your favorite season'],
      ['stand', 'Stand up if you have a printed family group photo framed at home'],
      ['sit', 'Sit down if you carefully remove every seed before biting into watermelon'],
      ['stay', 'Stay standing if you can sew on a button or replace tricky batteries yourself'],
      ['stand', 'Stand up if you still own a toy, book, or photo from over ten years ago'],
      ['sit', 'Sit down if you prefer setting TV volume to an even number or multiple of five'],
      ['stay', 'Stay standing if you grabbed a classic street snack at a market or park this year'],
      ['stand', 'Stand up if you automatically gather empty cups and dishes to take to the kitchen'],
      ['sit', 'Sit down if you flipped every sofa cushion just to find the missing remote'],
      ['stay', 'Stay standing if you enjoy quiet morning walks or early market runs'],
      ['stand', 'Stand up if someone in your family shares your birth month or zodiac sign'],
      ['sit', 'Sit down if you always invite everyone else to dig in before eating']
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
    if (Array.isArray(customItems) && customItems.length) {
      customItems.forEach((row, idx) => {
        all.push({ id: `custom-${idx}`, pack: 'custom', action: row.action || 'stand', text: row.text });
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
