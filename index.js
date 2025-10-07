const TelegramBot = require('node-telegram-bot-api'); 
const token = "8207106350:AAExqzMluZYhpz8uWZNi19oZRyhVAqT9UMg"
const bot = new TelegramBot(token, {polling : true});


bot.setMyCommands([
    {
        command :  '/start ',
        description : "Botga start berish"
    },
    {
        command :  '/info ',
        description : "INTENTION ACADEMY xaqida malumot"
    },
    {
        command :  '/3dmax ',
        description : "3 D MAX Haqida malumot "
    },
    {
        command :  '/dasturlash',
        description : "Dasturlash Haqida malumot "
    },
])
 
bot.on("message",(msg)=>{
    const text = msg.text
    const chatId = msg.chat.id
    if(text === "/start"){
      return  bot.sendMessage(chatId, `Salom 🖐, ${msg.chat.first_name}!` )
    }
    if(text === "/info"){
        return  bot.sendMessage(chatId, ` Intention o’quv markazida kuzgi qabul boshlandi ✨    Markazda turk tilidan tahsil oling, hamda kompyuter savodxonligi darslariga 50% chegirma asosida qatnashing 🤩 Kelajakni Intention bilan quring !`)
    }
    if(text === "/3dmax"){
        return bot.sendMessage(chatId, ` ${msg.chat.first_name}   3ds Max kursi — 3D dizayn olamiga qadam qo‘y! ⠀

        ✅ 3D modellashtirishni 0’dan o‘rganing
        ✅ Interyer va eksteryer dizayn yasashni o‘rganasiz
        ✅ Har bir dars amaliy loyihalar bilan
        ✅ Portfoliongizni yaratishga yordam beramiz
        ⠀
        🚀 Kurs kimlar uchun?
        — Dizayner bo‘lishni istaydiganlar
        — Arxitektor va interyer dizaynerlar
        — 3D grafikani kasb qilmoqchi bo‘lganlar
        ⠀
        📍 Offline formatda
        🎁 1-chi dars bepul!`
        )
    } 
    if(text === "/Dasturlash"){
        return   bot.sendMessage(chatId, ` ${msg.chat.first_name}  Kelajakni bugundan boshlang!

        Dasturlash — bu faqat kasb emas, balki dunyoni o’zgartirish imkoniyatidir. Kompyuter dasturlashni o’rganish orqali nafaqat bugungi kunda, balki kelajakda ham o’z o’rningizni topishingiz mumkin.

        Bizning Dasturlash Kurslari nafaqat tajribali o’qituvchilar bilan, balki eng yangi texnologiyalarni o’z ichiga olgan darslar bilan taqdim etiladi. Sizni barcha bosqichlar — boshlang’ichdan to professional darajagacha o’rgatamiz.
        
        📈 Kelajagingizni yaratish uchun hoziroq boshlang!
         Dasturlashni o’rganish orqali siz yangi imkoniyatlarga yo’l ochasiz:
        💡 Startap yaratish
        💻 IT sohasida ishlash
        📱 Mobil ilovalar ishlab chiqish
        🌍 Global loyihalarda qatnashish
        
        🔗 Batafsil ma’lumot va ro’yxatdan o’tish uchun profilimizga tashrif buyuring! `
         )
    } 

    bot.sendMessage(chatId, `  ${msg.chat.first_name} Uzur sizni tushunmadim`)
})


