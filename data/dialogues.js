// 教学用虚构情境。每个数组的同一位置对应同一位说话人的同一句话。
window.DIALOGUES = {
  checkup: {
    speakers: ['医护', '患者', '医护'],
    zh: [
      '为了核对体检预约，请告诉我您的全名和出生日期。',
      '我可以写下来吗？',
      '当然，姓名请按护照上的拼写来写。'
    ],
    en: [
      'Could I have your full name and date of birth to confirm your checkup appointment?',
      'May I write them down?',
      'Of course. Please spell your name as it appears on your passport.'
    ],
    ja: [
      '健診のご予約を確認しますので、お名前をフルネームで、生年月日とあわせてお伺いできますか。',
      '紙に書いてもいいですか。',
      'もちろんです。お名前はパスポートと同じつづりでお願いします。'
    ],
    ko: [
      '건강검진 예약 확인을 위해 성함과 생년월일을 말씀해 주시겠어요?',
      '적어 드려도 될까요?',
      '네, 성함은 여권에 적힌 대로 써 주세요.'
    ],
    ru: [
      'Чтобы проверить запись на медосмотр, назовите, пожалуйста, ваше полное имя и дату рождения.',
      'Можно я напишу эти данные?',
      'Конечно. Напишите имя и фамилию так, как они указаны в паспорте.'
    ],
    es: [
      '¿Podría decirme su nombre completo y su fecha de nacimiento para confirmar su cita para el chequeo médico?',
      '¿Puedo anotarlos?',
      'Por supuesto. Escriba su nombre tal como figura en el pasaporte.'
    ],
    fr: [
      'Pour confirmer votre rendez-vous pour le bilan de santé, pouvez-vous me donner votre nom complet et votre date de naissance ?',
      'Est-ce que je peux les écrire ?',
      'Bien sûr. Écrivez votre nom complet comme sur votre passeport.'
    ],
    ar: [
      'لتأكيد موعد الفحص الطبي، ما اسمك الكامل وتاريخ ميلادك؟',
      'هل يمكنني كتابة هذه المعلومات؟',
      'بالطبع، يُرجى كتابة الاسم كما هو وارد في جواز السفر.'
    ],
    id: [
      'Untuk mencocokkan data janji pemeriksaan kesehatan, boleh saya tahu nama lengkap dan tanggal lahir Anda?',
      'Bolehkah saya menuliskannya?',
      'Tentu. Silakan tulis nama Anda sesuai dengan ejaan di paspor.'
    ],
    de: [
      'Darf ich Ihren vollständigen Namen und Ihr Geburtsdatum erfahren, um Ihren Vorsorgetermin zu überprüfen?',
      'Kann ich beides aufschreiben?',
      'Natürlich. Bitte schreiben Sie Ihren Namen genau wie in Ihrem Reisepass.'
    ]
  },
  surgery: {
    speakers: ['患者', '医护', '患者'],
    zh: [
      '我还不太清楚这次手术有哪些风险。',
      '您希望我请手术医生再解释一遍吗？',
      '是的，我想在签字前再听一遍。'
    ],
    en: [
      'I’m still not sure what the risks of this operation are.',
      'Would you like me to ask the surgeon to explain them again?',
      'Yes, I’d like to hear the explanation again before I sign.'
    ],
    ja: [
      '今回の手術にどんなリスクがあるのか、まだよく分からないんです。',
      '執刀医にもう一度説明してもらいましょうか。',
      'はい、署名する前にもう一度説明を聞きたいです。'
    ],
    ko: [
      '이번 수술에 어떤 위험이 있는지 아직 잘 모르겠어요.',
      '수술을 집도하실 선생님께 다시 설명해 달라고 말씀드릴까요?',
      '네, 서명하기 전에 다시 한번 설명을 듣고 싶어요.'
    ],
    ru: [
      'Мне всё ещё не совсем понятно, какие риски связаны с этой операцией.',
      'Хотите, я попрошу хирурга ещё раз объяснить вам эти риски?',
      'Да, я хочу ещё раз выслушать объяснение, прежде чем подписывать документ.'
    ],
    es: [
      'Todavía no tengo claro qué riesgos tiene esta operación.',
      '¿Quiere que le pida al cirujano que se los explique de nuevo?',
      'Sí, me gustaría volver a escuchar la explicación antes de firmar.'
    ],
    fr: [
      'Je ne comprends pas encore très bien les risques de cette opération.',
      'Voulez-vous que je demande au chirurgien de vous les expliquer à nouveau ?',
      'Oui, je voudrais réentendre ses explications avant de signer.'
    ],
    ar: [
      'ما زلت لا أفهم تمامًا ما هي مخاطر هذه العملية.',
      'هل أطلب من الجرّاح أن يشرح لك المخاطر مرة أخرى؟',
      'نعم، أود سماع الشرح مرة أخرى قبل التوقيع.'
    ],
    id: [
      'Saya masih belum begitu paham apa saja risiko operasi ini.',
      'Apakah Anda ingin saya meminta dokter bedah untuk menjelaskannya lagi?',
      'Ya, saya ingin mendengar penjelasannya sekali lagi sebelum menandatangani formulir.'
    ],
    de: [
      'Mir ist noch nicht ganz klar, welche Risiken diese Operation mit sich bringt.',
      'Soll ich den Chirurgen bitten, Ihnen die Risiken noch einmal zu erklären?',
      'Ja, ich möchte die Erklärung noch einmal hören, bevor ich unterschreibe.'
    ]
  },
  internal: {
    speakers: ['医护', '患者', '医护'],
    zh: [
      '您是从什么时候开始咳嗽的？',
      '昨天晚上，大概八点。',
      '我确认一下，您是昨晚八点左右开始咳嗽的，对吗？'
    ],
    en: [
      'When did your cough start?',
      'Last night, around eight.',
      'Just to confirm, you started coughing around eight last night. Is that right?'
    ],
    ja: [
      'せきはいつから出ていますか。',
      '昨日の夜、8時ごろからです。',
      '確認ですが、せきが出始めたのは昨夜の8時ごろでよろしいですか。'
    ],
    ko: [
      '언제부터 기침이 나기 시작했나요?',
      '어제 저녁 여덟 시쯤이요.',
      '확인차 여쭤보는데, 어제 저녁 여덟 시쯤부터 기침이 나기 시작한 게 맞나요?'
    ],
    ru: [
      'Когда у вас начался кашель?',
      'Вчера вечером, около восьми.',
      'Уточню: кашель начался вчера около восьми вечера, верно?'
    ],
    es: [
      '¿Cuándo empezó la tos?',
      'Ayer, sobre las ocho de la noche.',
      'Para confirmar, ¿empezó a toser ayer sobre las ocho de la noche?'
    ],
    fr: [
      'Depuis quand toussez-vous ?',
      'Depuis hier soir, vers vingt heures.',
      'Si je comprends bien, vous avez commencé à tousser hier vers vingt heures, c’est bien ça ?'
    ],
    ar: [
      'متى بدأ السعال؟',
      'مساء أمس، حوالي الساعة الثامنة.',
      'للتأكد، بدأ السعال حوالي الساعة الثامنة من مساء أمس، أليس كذلك؟'
    ],
    id: [
      'Sejak kapan Anda mulai batuk?',
      'Tadi malam, sekitar pukul delapan.',
      'Saya ingin memastikan, Anda mulai batuk tadi malam sekitar pukul delapan, benar begitu?'
    ],
    de: [
      'Wann hat der Husten angefangen?',
      'Gestern Abend gegen acht.',
      'Zur Sicherheit noch mal: Der Husten hat gestern Abend gegen acht angefangen, richtig?'
    ]
  },
  cardio: {
    speakers: ['患者', '医护', '患者'],
    zh: [
      '我一天会心慌两三次。',
      '明白了，那每次心慌大概会持续多久？',
      '每次大约五分钟。'
    ],
    en: [
      'I get palpitations two or three times a day.',
      'I see. How long do they usually last each time?',
      'About five minutes each time.'
    ],
    ja: [
      '1日に2、3回、動悸がします。',
      'そうですか。動悸は1回につきどのくらい続きますか。',
      '毎回5分くらいです。'
    ],
    ko: [
      '하루에 두세 번 가슴이 두근거려요.',
      '그렇군요. 한 번 두근거리기 시작하면 얼마나 오래 가나요?',
      '한 번에 5분 정도요.'
    ],
    ru: [
      'У меня два-три раза в день сильно бьётся сердце.',
      'Понятно. А сколько времени это обычно длится каждый раз?',
      'Каждый раз около пяти минут.'
    ],
    es: [
      'Tengo palpitaciones dos o tres veces al día.',
      'Entiendo. ¿Cuánto suelen durar cada vez?',
      'Unos cinco minutos cada vez.'
    ],
    fr: [
      'J’ai des palpitations deux ou trois fois par jour.',
      'D’accord. Combien de temps durent-elles à chaque fois ?',
      'Environ cinq minutes à chaque fois.'
    ],
    ar: [
      'أشعر بخفقان القلب مرتين أو ثلاث مرات في اليوم.',
      'فهمت. وكم يستمر الخفقان عادةً في كل مرة؟',
      'حوالي خمس دقائق في كل مرة.'
    ],
    id: [
      'Jantung saya berdebar-debar dua atau tiga kali sehari.',
      'Baik. Setiap kali berdebar, biasanya berlangsung berapa lama?',
      'Sekitar lima menit setiap kali.'
    ],
    de: [
      'Ich habe zwei- bis dreimal am Tag Herzklopfen.',
      'Verstehe. Wie lange hält das Herzklopfen jeweils an?',
      'Jedes Mal etwa fünf Minuten.'
    ]
  },
  dental: {
    speakers: ['医护', '患者', '医护'],
    zh: [
      '检查时如果想暂停，请举起左手。',
      '像这样吗？',
      '对，我一看到您举手就会停下来。'
    ],
    en: [
      'If you need a break during the exam, please raise your left hand.',
      'Like this?',
      'Yes, I’ll stop as soon as I see you raise your hand.'
    ],
    ja: [
      '診察中に少し休みたいときは、左手を挙げてください。',
      'こうですか。',
      'はい、手を挙げてくださったら、すぐに中断します。'
    ],
    ko: [
      '검사 중에 잠시 쉬고 싶으시면 왼손을 들어 주세요.',
      '이렇게요?',
      '네, 손을 드시는 게 보이면 바로 멈출게요.'
    ],
    ru: [
      'Если во время осмотра вам понадобится перерыв, поднимите левую руку.',
      'Вот так?',
      'Да, я остановлюсь, как только увижу, что вы подняли руку.'
    ],
    es: [
      'Si necesita una pausa durante la revisión, levante la mano izquierda.',
      '¿Así?',
      'Sí, pararé en cuanto vea que levanta la mano.'
    ],
    fr: [
      'Si vous souhaitez faire une pause pendant l’examen, levez la main gauche.',
      'Comme ça ?',
      'Oui, je m’arrêterai dès que je vous verrai lever la main.'
    ],
    ar: [
      'إذا أردت التوقف قليلًا أثناء الفحص، فيُرجى رفع اليد اليسرى.',
      'هكذا؟',
      'نعم، سأتوقف فور رؤيتك ترفع يدك.'
    ],
    id: [
      'Jika ingin berhenti sejenak saat pemeriksaan, silakan angkat tangan kiri.',
      'Seperti ini?',
      'Ya, saya akan langsung berhenti begitu melihat Anda mengangkat tangan.'
    ],
    de: [
      'Wenn Sie während der Untersuchung eine Pause brauchen, heben Sie bitte die linke Hand.',
      'So?',
      'Ja, ich höre sofort auf, wenn ich sehe, dass Sie die Hand heben.'
    ]
  },
  pediatrics: {
    speakers: ['医护', '家长', '医护'],
    zh: [
      '孩子对食物或药物有过敏反应吗？',
      '我女儿吃过一种药后起了疹子，我记不清药名了。',
      '我先记录这次反应，稍后再和您核对药名。'
    ],
    en: [
      'Has your child ever had an allergic reaction to food or medicine?',
      'My daughter had a rash after taking some medicine. I can’t remember its name.',
      'I’ll record the reaction now and check the name of the medicine with you later.'
    ],
    ja: [
      'お子さんは食べ物やお薬でアレルギー反応が出たことはありますか。',
      '娘は薬を飲んだ後に発疹が出たことがありますが、薬の名前が思い出せません。',
      'まずそのときの症状を記録して、お薬の名前は後ほど一緒に確認しましょう。'
    ],
    ko: [
      '아이가 음식이나 약에 알레르기 반응을 보인 적이 있나요?',
      '딸아이가 약을 먹고 발진이 난 적이 있는데 약 이름은 기억이 안 나요.',
      '우선 그때 나타난 반응을 기록하고, 약 이름은 나중에 함께 확인하겠습니다.'
    ],
    ru: [
      'У вашего ребёнка когда-нибудь была аллергическая реакция на еду или лекарства?',
      'У дочери появилась сыпь после приёма лекарства. Не помню, как оно называлось.',
      'Я запишу, какая была реакция, а название лекарства уточню у вас позже.'
    ],
    es: [
      '¿Ha tenido su hija alguna reacción alérgica a algún alimento o medicamento?',
      'A mi hija le salió un sarpullido después de tomar un medicamento. No recuerdo el nombre.',
      'Voy a anotar la reacción y más tarde confirmaré con usted el nombre del medicamento.'
    ],
    fr: [
      'Votre fille a-t-elle déjà eu une réaction allergique à un aliment ou à un médicament ?',
      'Ma fille a eu une éruption cutanée après avoir pris un médicament. Je ne me souviens plus du nom.',
      'Je vais noter cette réaction et nous vérifierons ensemble le nom du médicament plus tard.'
    ],
    ar: [
      'هل سبق أن ظهرت على طفلتك أعراض حساسية تجاه طعام أو دواء؟',
      'أصيبت ابنتي بطفح جلدي بعد تناول دواء، ولا أتذكر اسمه.',
      'سأسجّل ما حدث الآن، وسأراجع معك اسم الدواء لاحقًا.'
    ],
    id: [
      'Apakah anak Anda pernah mengalami reaksi alergi terhadap makanan atau obat?',
      'Anak perempuan saya pernah mengalami ruam setelah minum obat. Saya lupa nama obatnya.',
      'Saya catat dulu reaksinya. Nanti kita periksa bersama nama obatnya.'
    ],
    de: [
      'Hat Ihr Kind schon einmal allergisch auf Lebensmittel oder Medikamente reagiert?',
      'Meine Tochter hatte nach der Einnahme eines Medikaments einen Ausschlag. Ich weiß den Namen nicht mehr.',
      'Ich notiere jetzt die Reaktion. Den Namen des Medikaments kläre ich später mit Ihnen.'
    ]
  },
  obgyn: {
    speakers: ['医护', '患者', '医护'],
    zh: [
      '您想单独和我谈，还是希望陪您来的人留下？',
      '我想先单独谈谈。',
      '好的，我请陪您来的人在外面稍等。'
    ],
    en: [
      'Would you prefer to speak with me in private or have the person who came with you stay?',
      'I’d like to talk in private first.',
      'Of course. I’ll ask them to wait outside for a moment.'
    ],
    ja: [
      '私と二人だけでお話ししますか。それとも、付き添いの方にも同席していただきますか。',
      'まずは二人だけで話したいです。',
      '分かりました。付き添いの方には外で少しお待ちいただきますね。'
    ],
    ko: [
      '저와 단둘이 말씀 나누시겠어요, 아니면 함께 오신 분도 같이 계시면 좋겠어요?',
      '우선은 단둘이 이야기하고 싶어요.',
      '알겠습니다. 함께 오신 분께 잠시 밖에서 기다려 달라고 말씀드릴게요.'
    ],
    ru: [
      'Вы хотите поговорить со мной наедине или предпочитаете, чтобы ваш сопровождающий остался?',
      'Сначала я хотела бы поговорить наедине.',
      'Хорошо, я попрошу вашего сопровождающего немного подождать за дверью.'
    ],
    es: [
      '¿Prefiere hablar conmigo a solas o quiere que se quede la persona que la acompaña?',
      'Primero me gustaría hablar a solas.',
      'De acuerdo. Le pediré que espere un momento fuera.'
    ],
    fr: [
      'Préférez-vous me parler en tête-à-tête ou souhaitez-vous que la personne qui vous accompagne reste ?',
      'J’aimerais d’abord vous parler en tête-à-tête.',
      'Bien sûr. Je vais lui demander de patienter un instant à l’extérieur.'
    ],
    ar: [
      'هل تفضّلين التحدث معي على انفراد أم ترغبين في بقاء من يرافقك؟',
      'أود التحدث على انفراد أولًا.',
      'حسنًا، سأطلب ممن يرافقك الانتظار قليلًا في الخارج.'
    ],
    id: [
      'Apakah Ibu ingin berbicara berdua saja dengan saya atau ingin pendamping Ibu tetap di sini?',
      'Saya ingin bicara berdua saja dulu.',
      'Baik, saya akan meminta pendamping Ibu menunggu sebentar di luar.'
    ],
    de: [
      'Möchten Sie mit mir unter vier Augen sprechen oder soll Ihre Begleitperson bleiben?',
      'Ich möchte zuerst unter vier Augen mit Ihnen sprechen.',
      'Gerne. Ich bitte Ihre Begleitperson, einen Moment draußen zu warten.'
    ]
  },
  emergency: {
    speakers: ['患者', '接待人员', '接待人员'],
    zh: [
      '我喘不过气来。',
      '我这就呼叫急诊团队。',
      '急诊团队请立即到接待处，有患者呼吸困难。'
    ],
    en: [
      'I’m having trouble breathing.',
      'I’m calling the emergency team right now.',
      'Emergency team, please come to reception immediately. A patient is having trouble breathing.'
    ],
    ja: [
      '息が苦しいです。',
      '今すぐ救急チームを呼びます。',
      '救急チームの方、至急受付に来てください。呼吸が苦しいと訴えている患者さんがいます。'
    ],
    ko: [
      '숨쉬기가 힘들어요.',
      '지금 바로 응급의료팀을 부르겠습니다.',
      '응급의료팀은 즉시 접수대로 와 주세요. 호흡 곤란을 호소하는 환자가 있습니다.'
    ],
    ru: [
      'Мне трудно дышать.',
      'Я сейчас же вызову бригаду экстренной помощи.',
      'Бригада экстренной помощи, срочно подойдите к стойке регистрации. У пациента затруднено дыхание.'
    ],
    es: [
      'Me cuesta respirar.',
      'Voy a llamar al equipo de urgencias ahora mismo.',
      'Equipo de urgencias, acudan de inmediato a recepción. Hay un paciente con dificultad para respirar.'
    ],
    fr: [
      'J’ai du mal à respirer.',
      'J’appelle tout de suite l’équipe des urgences.',
      'Équipe des urgences, venez immédiatement à l’accueil. Un patient a du mal à respirer.'
    ],
    ar: [
      'أجد صعوبة في التنفس.',
      'سأستدعي فريق الطوارئ فورًا.',
      'يرجى من فريق الطوارئ الحضور فورًا إلى الاستقبال. هناك مريض يعاني من صعوبة في التنفس.'
    ],
    id: [
      'Saya sulit bernapas.',
      'Saya panggil tim gawat darurat sekarang juga.',
      'Tim gawat darurat, mohon segera ke meja pendaftaran. Ada pasien yang kesulitan bernapas.'
    ],
    de: [
      'Ich bekomme schlecht Luft.',
      'Ich rufe sofort das Notfallteam.',
      'Notfallteam, bitte sofort zur Anmeldung. Ein Patient hat Atemnot.'
    ]
  }
};
