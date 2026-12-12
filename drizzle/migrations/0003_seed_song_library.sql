
CREATE INDEX ON public.class_assignments (teacher_id);
CREATE INDEX ON public.practice_recordings (assignment_id);
CREATE INDEX ON public.raag_suggestions (request_id);
CREATE INDEX ON public.raag_suggestions (song_id);
CREATE INDEX ON public.song_requests (song_id);
CREATE INDEX ON public.teacher_references (teacher_id);

INSERT INTO public.songs (title, film, language, singer, composer, raag, system, why_fits) VALUES
('Chandan Sa Badan','Saraswatichandra','Hindi','Mukesh','Kalyanji-Anandji','yaman','hindustani','Uses teevra Ma throughout. The melody keeps resting on Ga and Ni, the two strongest notes of Yaman.'),
('Jab Deep Jale Aana','Chitchor','Hindi','K. J. Yesudas, Hemlata','Ravindra Jain','yaman','hindustani','A gentle evening song built on Yaman''s Ni Re Ga opening. Teevra Ma gives it the bright Yaman colour.'),
('Ehsaan Tera Hoga Mujh Par','Junglee','Hindi','Mohammed Rafi','Shankar-Jaikishan','yaman','hindustani','The phrases climb through Ma (teevra) to Dha and Ni, the classic Yaman path.'),
('Nigahen Milane Ko Jee Chahta Hai','Dil Hi To Hai','Hindi','Asha Bhosle','Roshan','yaman','hindustani','A qawwali-style song that stays in Yaman''s note set, with strong Ga and Ni.'),
('Mann Re Tu Kahe Na Dheer Dhare','Chitralekha','Hindi','Mohammed Rafi','Roshan','yaman','hindustani','Calm, devotional and slow. Teevra Ma and long holds on Ga point to Yaman Kalyan.'),
('Kisi Patthar Ki Moorat Se','Humraaz','Hindi','Mahendra Kapoor','Ravi','yaman','hindustani','All shuddha notes with teevra Ma, moving the Yaman way from Ni up to Ga.'),
('Aansoo Bhari Hain','Parvarish','Hindi','Mukesh','Dattaram','yaman','hindustani','Sad words, but the notes are Yaman: teevra Ma and a strong Ni–Re–Ga opening.'),
('Babul Mora Naihar Chhooto Jaye','Street Singer','Hindi','K. L. Saigal','R. C. Boral','bhairavi','hindustani','A thumri in Bhairavi. All the komal notes — Re, Ga, Dha, Ni — give its tender, aching feel.'),
('Laaga Chunari Mein Daag','Dil Hi To Hai','Hindi','Manna Dey','Roshan','bhairavi','hindustani','A classical-style song in Bhairavi, with komal Re and komal Dha clearly heard in the taans.'),
('Mera Joota Hai Japani','Shree 420','Hindi','Mukesh','Shankar-Jaikishan','bhairavi','hindustani','A cheerful tune that still sits on Bhairavi''s komal notes. Shows that Bhairavi is not only sad.'),
('Sab Kuch Seekha Humne','Anari','Hindi','Mukesh','Shankar-Jaikishan','bhairavi','hindustani','Gentle and simple, built on komal Ga and komal Ni.'),
('Tu Ganga Ki Mauj','Baiju Bawra','Hindi','Mohammed Rafi, Lata Mangeshkar','Naushad','bhairavi','hindustani','Naushad set this in Bhairavi. Listen for komal Re in the descending lines.'),
('Awara Hoon','Awaara','Hindi','Mukesh','Shankar-Jaikishan','bhairavi','hindustani','A famous film tune drawn from Bhairavi''s komal note set.'),
('Ramaiya Vastavaiya','Shree 420','Hindi','Lata Mangeshkar, Mohammed Rafi, Mukesh','Shankar-Jaikishan','bhairavi','hindustani','The chorus moves through komal Ga and komal Ni, the Bhairavi colour.'),
('Dost Dost Na Raha','Sangam','Hindi','Mukesh','Shankar-Jaikishan','bhairavi','hindustani','Uses Bhairavi''s soft, komal notes to carry the sense of loss.'),
('Mohe Bhool Gaye Sanwariya','Baiju Bawra','Hindi','Lata Mangeshkar','Naushad','bhairav','hindustani','Komal Re and komal Dha with shuddha Ga and Ni — the serious dawn mood of Bhairav.'),
('Jago Mohan Pyare','Jagte Raho','Hindi','Lata Mangeshkar','Salil Chowdhury','bhairav','hindustani','A waking-up song, fittingly in the morning raag Bhairav. Listen for the slow komal Re.'),
('Man Tarpat Hari Darshan Ko Aaj','Baiju Bawra','Hindi','Mohammed Rafi','Naushad','malkauns','hindustani','Only five notes: Sa, komal Ga, Ma, komal Dha, komal Ni. No Re and no Pa — that''s Malkauns.'),
('Aadha Hai Chandrama Raat Aadhi','Navrang','Hindi','Mahendra Kapoor, Asha Bhosle','C. Ramchandra','malkauns','hindustani','A late-night song on Malkauns'' five komal-heavy notes, skipping Re and Pa.'),
('O Duniya Ke Rakhwale','Baiju Bawra','Hindi','Mohammed Rafi','Naushad','darbari','hindustani','The slow, heavy komal Ga with a shake (andolan) is Darbari''s signature.'),
('Tora Man Darpan Kehlaye','Kaajal','Hindi','Asha Bhosle','Ravi','darbari','hindustani','A calm bhajan on Darbari''s deep, slow phrases.'),
('Guzre Hain Aaj Ishq Mein','Dil Diya Dard Liya','Hindi','Mohammed Rafi','Naushad','darbari','hindustani','Uses Darbari''s komal Ga and komal Dha, moving slowly in the lower notes.'),
('Mohabbat Ki Jhoothi Kahani Pe Roye','Mughal-e-Azam','Hindi','Lata Mangeshkar','Naushad','darbari','hindustani','Grave and sad, with the oscillating komal Ga of Darbari Kanada.'),
('Jhanak Jhanak Tori Baaje Payaliya','Mere Huzoor','Hindi','Manna Dey','Shankar-Jaikishan','darbari','hindustani','Sung in a classical style in Darbari, with clear Darbari phrases in the alaap.'),
('Naino Mein Badra Chhaye','Mera Saaya','Hindi','Lata Mangeshkar','Madan Mohan','bhimpalasi','hindustani','Komal Ga and komal Ni with the Ni Sa Ma opening of Bhimpalasi.'),
('Khilte Hain Gul Yahan','Sharmilee','Hindi','Kishore Kumar','S. D. Burman','bhimpalasi','hindustani','A soft melody built around Bhimpalasi''s Ma and Pa.'),
('Tu Chhupi Hai Kahan','Navrang','Hindi','Manna Dey, Asha Bhosle','C. Ramchandra','bhimpalasi','hindustani','The longing phrases use komal Ga and Ni the Bhimpalasi way.'),
('Jyoti Kalash Chhalke','Bhabhi Ki Chudiyan','Hindi','Lata Mangeshkar','Sudhir Phadke','bhupali','hindustani','Only five notes — Sa Re Ga Pa Dha. No Ma, no Ni. That''s Bhupali.'),
('Sayonara Sayonara','Love in Tokyo','Hindi','Lata Mangeshkar','Shankar-Jaikishan','bhupali','hindustani','A playful tune using only the five Bhupali notes.'),
('Pankh Hoti To Ud Aati Re','Sehra','Hindi','Lata Mangeshkar','Ramlal','bhupali','hindustani','Bright and light, on the five-note Bhupali scale.'),
('Ghanshyam Sundara Shridhara','Amar Bhoopali','Marathi','Lata Mangeshkar, Panditrao Nagarkar','Vasant Desai','bhupali','hindustani','A morning song named for the raag, using its five notes only.'),
('Vande Mataram','Anand Math','Hindi','Lata Mangeshkar','Hemant Kumar','desh','hindustani','Desh''s Re Ma Pa Ni Sa climb and soft komal Ni coming down.'),
('Gori Tori Paijaniya','Mehbooba','Hindi','Lata Mangeshkar','R. D. Burman','desh','hindustani','Uses both Ni''s like Desh: shuddha Ni going up, komal Ni coming down.'),
('Aaj Kal Paon Zameen Par Nahin Padte','Ghar','Hindi','Lata Mangeshkar','R. D. Burman','khamaj','hindustani','Light and romantic, with shuddha Ni rising and komal Ni falling, as in Khamaj.'),
('Vaishnav Jan To','—','Gujarati','Traditional','Narsinh Mehta','khamaj','hindustani','A bhajan usually sung in Khamaj, with its gentle komal Ni.'),
('Main Pal Do Pal Ka Shayar Hoon','Kabhi Kabhie','Hindi','Mukesh','Khayyam','pahadi','hindustani','Pahadi''s folk-like movement in the lower notes, around Sa, Dha and Pa.'),
('Kabhi Kabhi Mere Dil Mein','Kabhi Kabhie','Hindi','Mukesh, Lata Mangeshkar','Khayyam','pahadi','hindustani','Khayyam''s Pahadi: simple notes, lots of movement below Sa.'),
('Pardesiyon Se Na Ankhiyan Milana','Jab Jab Phool Khile','Hindi','Mohammed Rafi','Kalyanji-Anandji','pahadi','hindustani','A hill-folk feel with Pahadi''s Ga Re Sa Dha phrase.'),
('Abhi Na Jao Chhod Kar','Hum Dono','Hindi','Mohammed Rafi, Asha Bhosle','Jaidev','pahadi','hindustani','Gentle Pahadi colour with notes that lean toward the lower octave.'),
('Mere Naina Sawan Bhadon','Mehbooba','Hindi','Kishore Kumar','R. D. Burman','shivranjani','hindustani','Five notes with komal Ga: Sa Re ga Pa Dha. The sad, pleading Shivranjani sound.'),
('Bahut Pyar Karte Hain','Saajan','Hindi','S. P. Balasubrahmanyam','Nadeem-Shravan','shivranjani','hindustani','Built on Shivranjani''s five notes; komal Ga carries the emotion.'),
('Jaane Kahan Gaye Woh Din','Mera Naam Joker','Hindi','Mukesh','Shankar-Jaikishan','shivranjani','hindustani','A song of memory, in Shivranjani''s pentatonic scale with komal Ga.'),
('Radha Na Bole Na Bole','Azaad','Hindi','Lata Mangeshkar','C. Ramchandra','bageshree','hindustani','Bageshree''s komal Ga and Ni with a strong Ma, and Pa used very little.'),
('Jaag Dard-e-Ishq Jaag','Anarkali','Hindi','Lata Mangeshkar, Hemant Kumar','C. Ramchandra','bageshree','hindustani','A night raag for a night song; Ma–Dha–Ni phrases point to Bageshree.'),
('Hum Ko Man Ki Shakti Dena','Guddi','Hindi','Vani Jairam','Vasant Desai','kedar','hindustani','A prayer that leans on Ma, with Kedar''s Sa–Ma leap.'),
('Saanjh Dhale Gagan Tale','Utsav','Hindi','Suresh Wadkar','Laxmikant-Pyarelal','marwa','hindustani','A sunset song; komal Re and teevra Ma give the restless Marwa feel.'),
('Jaa Tose Nahin Bolun Kanhaiya','Parivaar','Hindi','Lata Mangeshkar, Manna Dey','Salil Chowdhury','hamsadhwani','hindustani','Only Sa Re Ga Pa Ni — the five bright notes of Hamsadhwani.'),
('Vatapi Ganapatim Bhaje','—','Sanskrit','Traditional','Muthuswami Dikshitar','hamsadhwani','carnatic','The best-known kriti in Hamsadhwani, often sung to open a concert.'),
('Bedardi Baalma Tujhko','Arzoo','Hindi','Lata Mangeshkar','Shankar-Jaikishan','charukeshi','hindustani','Shuddha Re and Ga with komal Dha and Ni — Charukeshi''s mixed colour.'),
('Chhuo Lene Do Nazuk Hothon Ko','Kaajal','Hindi','Mohammed Rafi','Ravi','charukeshi','hindustani','A ghazal in Charukeshi; listen for komal Dha moving to Pa.'),
('Shankara Nadasharira Para','Sankarabharanam','Telugu','S. P. Balasubrahmanyam','K. V. Mahadevan','bilawal','carnatic','Sung in Shankarabharanam, the Carnatic match of Bilawal: all shuddha notes.'),
('Omkara Nadanu','Sankarabharanam','Telugu','S. P. Balasubrahmanyam, S. Janaki','K. V. Mahadevan','bilawal','carnatic','Another song from the film named after the raag, in Shankarabharanam.'),
('Janani Janani','Thaai Mookaambikai','Tamil','Ilaiyaraaja','Ilaiyaraaja','yaman','carnatic','A devotional song in Kalyani, the Carnatic raag that matches Yaman''s notes.'),
('Vasudevayani','—','Telugu','Traditional','Tyagaraja','yaman','carnatic','A Tyagaraja kriti in Kalyani (Yaman''s Carnatic match).'),
('Krishna Nee Begane Baaro','—','Kannada','Traditional','Vyasatirtha','yaman','carnatic','Usually sung in Yamunakalyani, a close cousin of Yaman Kalyan.'),
('Ninnukori','—','Telugu','Traditional','Poochi Srinivasa Iyengar','bhupali','carnatic','A famous varnam in Mohanam, which has the same five notes as Bhupali.'),
('Brochevarevarura','—','Telugu','Traditional','Mysore Vasudevachar','khamaj','carnatic','A popular kriti in Khamas, the Carnatic cousin of Khamaj.'),
('Nagumomu Ganaleni','—','Telugu','Traditional','Tyagaraja','bhimpalasi','carnatic','In Abheri, the Carnatic raag closest to Bhimpalasi.'),
('Samaja Vara Gamana','—','Telugu','Traditional','Tyagaraja','malkauns','carnatic','In Hindolam, which uses the same five notes as Malkauns.'),
('Chakkani Raja Margamu','—','Telugu','Traditional','Tyagaraja','kafi','carnatic','In Kharaharapriya, which has the same notes as Kafi.');

UPDATE public.songs SET youtube_query = title || ' ' || coalesce(nullif(film,'—'), composer) || ' song';

INSERT INTO public.bandishes (title, raag, taal, laya, khayal_type, tempo_bpm, sthayi_devanagari, sthayi_translit, antara_devanagari, antara_translit, mukhda_beat, notes, is_sample) VALUES
('Eri Aali Piya Bina','yaman','teentaal','drut','chota',160,'ए री आली पिया बिन, सखी कल न परत मोहे घड़ी पल छिन दिन','Eri aali piya bina, sakhi kal na parata mohe ghadi pal chhin din','जब से पिया परदेस गवन कीनो, रतियाँ कटत मोरी तारे गिन गिन','Jab se piya pardes gavan kino, ratiyan katat mori taare gin gin',9,'A first chota khayal for most students of Yaman.',true),
('Mukh Mod Mod Musukat Jaat','malkauns','teentaal','madhya','chota',120,'मुख मोड़ मोड़ मुसकात जात','Mukh mod mod musukat jaat',NULL,NULL,9,'Teacher: please add the antara.',true),
('Jab Se Tum Sang Laagali Preet','bhupali','teentaal','drut','chota',150,'जब से तुम संग लागली प्रीत','Jab se tum sang laagali preet',NULL,NULL,9,'Teacher: please add the antara.',true),
('Yaman vilambit (teacher to add words)','yaman','ektaal','vilambit','bada',40,NULL,NULL,NULL,NULL,1,'Practise the vilambit ektaal theka with tanpura. Your teacher can add the words of your bada khayal.',true);
