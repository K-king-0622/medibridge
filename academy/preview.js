// 体检公开体验案例，由完整场景题库导出。
window.ACADEMY_PREVIEW = {
  "title": "离境前能拿到报告吗？",
  "role": "体检协调员",
  "goal": "核对离境安排，确认报告需求，把未确定的事项交给负责团队。",
  "task": "一位旅客计划在中国体检。你负责从预约沟通到报告交付交接。",
  "rubric": [
    "用明确的日期和当地时间核对行程。",
    "区分报告出具时间、报告语言与送达方式。",
    "交接时写清待确认事项和回复责任人。"
  ],
  "handoff": {
    "prompt": "写给体检预约和报告团队，说明旅客行程、报告诉求，以及双方各自需要确认的事项。",
    "zh": "旅客 12 月 18 日离境，希望离境前体检，上午有空，最晚离院时间待确认。请预约团队核对可选时段。旅客需要英文报告，希望当天领取。若回国后才能领取，希望走院方渠道。请报告团队核实英文版、出具时间和领取方式，由协调员核对联络方式后回复。",
    "en": "The traveller leaves China on 18 December and wants a check-up before departure. Mornings work, and the latest time they can stay at the hospital is still unconfirmed. Please check available slots with the booking team. The traveller needs an English report and asks about same-day delivery. If it is ready after they return home, they prefer an official hospital channel. The reports team should confirm English availability, turnaround time and delivery. The coordinator should verify contact details before replying.",
    "id": "Pasien akan meninggalkan Tiongkok pada 18 Desember dan ingin menjalani pemeriksaan sebelum berangkat. Pasien bisa datang pagi. Batas waktu untuk meninggalkan rumah sakit masih perlu dikonfirmasi. Mohon tim pendaftaran mengecek jadwal yang tersedia. Pasien memerlukan laporan dalam bahasa Inggris dan menanyakan apakah bisa diterima pada hari yang sama. Jika baru siap setelah pasien pulang, pasien memilih kanal resmi rumah sakit. Mohon tim laporan memastikan ketersediaan versi Inggris, waktu terbit dan cara penerimaannya. Koordinator perlu memastikan kontak pasien sebelum membalas."
  },
  "turns": [
    {
      "zh": "我想在离开中国前做一次体检。可以帮我看看怎么预约吗？",
      "en": "I’d like a check-up before I leave China. Can you help me work out how to book one?",
      "id": "Saya ingin menjalani pemeriksaan kesehatan sebelum meninggalkan Tiongkok. Bisa bantu saya mencari tahu cara membuat janji?",
      "options": [
        {
          "zh": "这几天肯定有号，我先给您排上。",
          "en": "There’s definitely a slot in the next few days. I’ll book it now.",
          "id": "Pasti ada jadwal dalam beberapa hari ini. Saya buatkan janji sekarang.",
          "feedback": "没有核实余号和旅客时间，容易产生错误承诺。",
          "correct": false
        },
        {
          "zh": "请问是几月几日离境？按当地时间，您最迟几点需要离开医院？",
          "en": "What date are you leaving? What’s the latest time you can leave the hospital, in local time?",
          "id": "Tanggal berapa Anda berangkat? Menurut waktu setempat, paling lambat pukul berapa Anda harus meninggalkan rumah sakit?",
          "feedback": "确认具体日期、时区和离院时间后，才有条件核对可预约时段。",
          "correct": true
        },
        {
          "zh": "不用核对离境日期，您挑个上午到医院就行。",
          "en": "There’s no need to check your departure date. Just pick a morning to come in.",
          "id": "Tanggal keberangkatan tidak perlu dicek. Pilih saja salah satu pagi untuk datang.",
          "feedback": "应先核实离境日期和最晚离院时间，并确认院方可预约时段。",
          "correct": false
        }
      ]
    },
    {
      "zh": "我 12 月 18 日离境，上午可以过来。最晚几点得离开医院，我还要核对一下。我需要英文报告，能当天拿吗？",
      "en": "I leave China on 18 December and can come in the morning. I still need to check how late I can stay at the hospital. I need the report in English. Can I get it that day?",
      "id": "Saya meninggalkan Tiongkok pada 18 Desember dan bisa datang pagi. Saya masih perlu mengecek paling lambat pukul berapa harus meninggalkan rumah sakit. Saya perlu laporan dalam bahasa Inggris. Apakah bisa saya terima hari itu juga?",
      "options": [
        {
          "zh": "我会分别核实报告何时出具、是否有英文版，以及您离境后能否领取。",
          "en": "I’ll check when the report is issued, whether it is available in English, and whether you can receive it after you leave.",
          "id": "Saya akan mengecek kapan laporan terbit, apakah tersedia dalam bahasa Inggris, dan apakah Anda bisa menerimanya setelah pulang.",
          "feedback": "把出具时间、版本和领取方式分开核对，可以准确答复旅客的三项需求。",
          "correct": true
        },
        {
          "zh": "英文报告一般都比中文报告晚一天，您先定行程。",
          "en": "English reports usually take one extra day. Go ahead and finalize your plans.",
          "id": "Laporan bahasa Inggris biasanya memerlukan satu hari tambahan. Silakan tetapkan jadwal perjalanan Anda.",
          "feedback": "报告时间取决于机构及检查项目，不能使用未经核实的惯例替代确认。",
          "correct": false
        },
        {
          "zh": "我可以把中文报告发到公开翻译工具上，当天给您英文版。",
          "en": "I can upload the Chinese report to an online translator and give you an English version today.",
          "id": "Saya bisa mengunggah laporan bahasa Mandarin ke penerjemah daring dan memberikan versi bahasa Inggris hari ini.",
          "feedback": "公开上传可能泄露个人信息，且机器译文不能冒充机构出具的英文报告。",
          "correct": false
        }
      ]
    },
    {
      "zh": "如果报告要等我回国之后，我希望通过院方渠道领取。下一步联系谁？",
      "en": "If the report is ready after I get home, I’d like to receive it through an official hospital channel. Who do I contact next?",
      "id": "Jika laporannya baru terbit setelah saya pulang, saya ingin menerimanya melalui kanal resmi rumah sakit. Selanjutnya saya menghubungi siapa?",
      "options": [
        {
          "zh": "报告出了会有人联系您，先不用记联系方式。",
          "en": "Someone will contact you when it’s ready. You don’t need any contact details yet.",
          "id": "Nanti akan ada yang menghubungi Anda saat laporan siap. Anda belum perlu menyimpan kontak siapa pun.",
          "feedback": "缺少对接团队、待核实事项和回复安排，患者很难在离境后跟进。",
          "correct": false
        },
        {
          "zh": "把您的护照和报告需求发到群里，方便大家跟进。",
          "en": "Send your passport and report request to the group chat so everyone can follow up.",
          "id": "Kirim paspor dan permintaan laporan Anda ke grup percakapan agar semua orang bisa menindaklanjuti.",
          "feedback": "公开群聊不是合适的交接渠道，也不需要为确认领取流程分享护照。",
          "correct": false
        },
        {
          "zh": "我会把您的语言和领取需求交给报告团队，通过院方确认的渠道回复领取方法。方便确认您的联络方式吗？",
          "en": "I’ll hand your language and delivery requests over to the reports team. We’ll confirm how you can get the report through the hospital’s approved channel. May I confirm your contact details?",
          "id": "Saya akan meneruskan kebutuhan bahasa dan cara penerimaan kepada tim laporan. Kami akan mengonfirmasi cara pengambilan melalui kanal resmi rumah sakit. Boleh saya memastikan cara menghubungi Anda?",
          "feedback": "点明确切承担后续的团队，说明待回复内容，并确认经同意的联系方式。",
          "correct": true
        }
      ]
    }
  ]
};
