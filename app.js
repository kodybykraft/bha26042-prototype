/* Bron Afon website prototype (Kode by Kraft, tender BHA26042).
   Front end only: nothing is sent anywhere. Welsh strings are drafts for review by a Welsh speaker. */
(function () {
  "use strict";

  /* ---------------- Strings (en / cy) ---------------- */
  const S = {
    skip: ["Skip to main content", "Neidio i'r prif gynnwys"],
    proto: ["Prototype by <strong>Kode by Kraft</strong> for tender BHA26042. This is not the live Bron Afon website, and nothing you enter is sent anywhere.",
            "Prototeip gan <strong>Kode by Kraft</strong> ar gyfer tendr BHA26042. Nid gwefan fyw Bron Afon yw hon, ac nid yw dim byd rydych chi'n ei roi i mewn yn cael ei anfon."],
    notesBtn: ["Show design notes", "Dangos nodiadau dylunio"],
    notesBtnOff: ["Hide design notes", "Cuddio nodiadau dylunio"],
    welshFlag: ["", "Testun Cymraeg drafft yn y prototeip hwn. Ar y wefan go iawn, bydd siaradwr Cymraeg yn adolygu pob tudalen cyn cyhoeddi."],
    navHomes: ["Our homes", "Ein cartrefi"],
    navResidents: ["Residents", "Preswylwyr"],
    navCommunity: ["Community", "Cymuned"],
    navAbout: ["About us", "Amdanom ni"],
    navContact: ["Contact", "Cysylltu"],
    portal: ["My Bron Afon", "Fy Bron Afon"],
    menu: ["Menu", "Dewislen"],
    taskRent: ["Pay my rent", "Talu fy rhent"],
    taskRepair: ["Report a repair", "Rhoi gwybod am atgyweiriad"],
    taskHome: ["Find a home", "Dod o hyd i gartref"],
    footHub: ["Customer Hub, 8am to 5pm, Monday to Friday. Out of hours, emergency repair calls go to our emergency service.",
              "Hwb Cwsmeriaid, 8am tan 5pm, dydd Llun i ddydd Gwener. Y tu allan i oriau, mae galwadau am atgyweiriadau brys yn mynd i'n gwasanaeth brys."],
    footDo: ["Do it online", "Gwneud ar-lein"],
    footAbout: ["About Bron Afon", "Am Bron Afon"],
    footVoice: ["Your Voice", "Eich Llais"],
    footCareers: ["Careers", "Swyddi"],
    footAccess: ["Accessibility statement", "Datganiad hygyrchedd"],
    footPrivacy: ["Privacy", "Preifatrwydd"],
    footSmall: ["Bron Afon Community Housing. Prototype for discussion only: content is taken from bronafon.org.uk, and items marked \"sample\" show where live data would appear.",
                "Tai Cymunedol Bron Afon. Prototeip i'w drafod yn unig: daw'r cynnwys o bronafon.org.uk, ac mae eitemau sydd wedi'u marcio \"enghraifft\" yn dangos lle byddai data byw yn ymddangos."],

    // Home: doorstep
    hHello: ["What do you need to do today?", "Beth sydd angen i chi ei wneud heddiw?"],
    hLede: ["Pay your rent, report a repair or look for a home, any time, on any phone.", "Talwch eich rhent, rhowch wybod am atgyweiriad neu chwiliwch am gartref, unrhyw bryd, ar unrhyw ffôn."],
    pRentSub: ["Pay now, Direct Debit or a payment plan", "Talu nawr, Debyd Uniongyrchol neu gynllun talu"],
    pRepairSub: ["Tell us what's wrong and track it", "Dywedwch wrthym beth sydd o'i le a'i ddilyn"],
    pHomeSub: ["8,000+ homes across Torfaen", "Dros 8,000 o gartrefi ar draws Torfaen"],
    urgent: ["<strong>Emergency repair?</strong> A burst pipe, no power, no heating in winter or a severe roof leak: call us now, day or night. Smell gas? Call the National Gas Emergency line on 0800 111 999.",
             "<strong>Atgyweiriad brys?</strong> Peipen wedi byrstio, dim pŵer, dim gwres yn y gaeaf neu do yn gollwng yn ddrwg: ffoniwch ni nawr, ddydd neu nos. Arogli nwy? Ffoniwch y Llinell Argyfwng Nwy Genedlaethol ar 0800 111 999."],
    rentFree: ["<strong>Rent free week:</strong> no rent is charged for the week starting Monday 28 December 2026. If you're behind, please keep paying to catch up.",
               "<strong>Wythnos heb rent:</strong> ni chodir rhent am yr wythnos sy'n dechrau dydd Llun 28 Rhagfyr 2026. Os ydych chi ar ei hôl hi, daliwch ati i dalu i ddal i fyny."],

    // Home: river
    afonTitle: ["Along the Afon", "Ar hyd yr Afon"],
    afonLede: ["Bron Afon means \"riverside\". Follow the river for what's happening near you, changes on the way, and how to have your say.",
               "Ystyr Bron Afon yw glan yr afon. Dilynwch yr afon i weld beth sy'n digwydd yn agos atoch chi, newidiadau sydd ar y ffordd, a sut i ddweud eich dweud."],
    s1Place: ["Near you", "Yn agos atoch chi"],
    s1Title: ["Choose your town", "Dewiswch eich tref"],
    s1Intro: ["We'll show your Community Housing Officer, the next pop-up near you and local garages to let. We'll remember your choice on this device.",
              "Byddwn ni'n dangos eich Swyddog Tai Cymunedol, y digwyddiad nesaf yn agos atoch chi a garejys lleol i'w gosod. Byddwn ni'n cofio eich dewis ar y ddyfais hon."],
    otherTorfaen: ["Elsewhere in Torfaen", "Rhywle arall yn Nhorfaen"],
    officerH: ["Your Community Housing Officer", "Eich Swyddog Tai Cymunedol"],
    officerP: ["Name, photo and a \"message me\" link come from the housing system.", "Daw'r enw, y llun a dolen \"anfon neges\" o'r system dai."],
    officerBtn: ["Send a message", "Anfon neges"],
    eventH: ["Next pop-up or Talking Shop", "Y digwyddiad neu Siop Siarad nesaf"],
    eventP: ["Dates and places are added by Communications in the CMS and shown here by town.", "Mae'r Tîm Cyfathrebu yn ychwanegu dyddiadau a lleoedd yn y CMS, ac maen nhw'n ymddangos yma fesul tref."],
    garageH: ["Garages to let", "Garejys i'w gosod"],
    garageP: ["A live list of garages free now, first come first served.", "Rhestr fyw o garejys sydd ar gael nawr, y cyntaf i'r felin."],
    sample: ["sample", "enghraifft"],
    townsCap: ["North to south, the way the Afon Lwyd flows.", "O'r gogledd i'r de, fel mae'r Afon Lwyd yn llifo."],
    townEmpty: ["Choose a town on the river to see your officer, events and garages near you.", "Dewiswch dref ar yr afon i weld eich swyddog, digwyddiadau a garejys yn agos atoch chi."],
    stubKicker: ["Not in this prototype", "Ddim yn y prototeip hwn"],
    stubWould: ["In the full site this page would hold:", "Ar y wefan lawn, byddai'r dudalen hon yn cynnwys:"],
    stubTry: ["Try a journey that is built", "Rhowch gynnig ar daith sydd wedi'i hadeiladu"],
    searchT: ["Search", "Chwilio"],
    navSearch: ["Search", "Chwilio"],
    searchL: ["What are you looking for?", "Beth ydych chi'n chwilio amdano?"],
    searchSugg: ["Popular searches", "Chwiliadau poblogaidd"],
    sugRent: ["Pay rent", "Talu rhent"], sugDamp: ["Damp and mould", "Lleithder a llwydni"], sugGas: ["Gas safety", "Diogelwch nwy"], sugGarage: ["Garages", "Garejys"], sugBins: ["Anti-social behaviour", "Ymddygiad gwrthgymdeithasol"],
    searchN: ["{n} results", "{n} canlyniad"],
    searchN1: ["1 result", "1 canlyniad"],
    searchNone: ["No results. Try another word, or call us on 01633 620111.", "Dim canlyniadau. Rhowch gynnig ar air arall, neu ffoniwch ni ar 01633 620111."],
    sending: ["Sending…", "Yn anfon…"],
    s2Place: ["From 1 April 2027", "O 1 Ebrill 2027"],
    s2Title: ["A new way to pay your rent", "Ffordd newydd o dalu eich rhent"],
    s2Intro: ["We're replacing Allpay with Access Paysuite. If you pay by Direct Debit, you don't need to do anything: your collection date stays the same.",
              "Rydyn ni'n newid o Allpay i Access Paysuite. Os ydych chi'n talu drwy Ddebyd Uniongyrchol, does dim angen i chi wneud dim: bydd eich dyddiad casglu yn aros yr un fath."],
    pw1: ["By card", "Gyda cherdyn"], pw1d: ["At our office, or on a card machine some housing teams will carry.", "Yn ein swyddfa, neu ar beiriant cardiau y bydd rhai timau tai yn ei gario."],
    pw2: ["By text", "Drwy neges destun"], pw2d: ["We send you a link. Tap it to pay.", "Rydyn ni'n anfon dolen atoch chi. Tapiwch hi i dalu."],
    pw3: ["Call and pay", "Ffonio a thalu"], pw3d: ["A secure line, so you never read your card number out to anyone.", "Llinell ddiogel, fel nad oes rhaid i chi ddarllen rhif eich cerdyn i neb."],
    pw4: ["Open banking", "Bancio agored"], pw4d: ["Pay on this website with your reference number, straight from your bank.", "Talwch ar y wefan hon gyda'ch cyfeirnod, yn syth o'ch banc."],
    pw5: ["Direct Debit", "Debyd Uniongyrchol"], pw5d: ["Moves across for you. Your reference may change.", "Bydd yn symud drosodd i chi. Efallai y bydd eich cyfeirnod yn newid."],
    s3Place: ["Your Voice", "Eich Llais"],
    s3Title: ["Help shape how we work", "Helpwch i lunio sut rydyn ni'n gweithio"],
    s3Quote: ["We would love you to get involved with us and share your views on what it feels like to live in a Bron Afon home.",
              "Byddem wrth ein bodd petaech chi'n cymryd rhan a rhannu eich barn am sut beth yw byw mewn cartref Bron Afon."],
    s3QuoteBy: ["Bron Afon, Your Voice", "Bron Afon, Eich Llais"],
    v1: ["Rate a repair when we text you afterwards", "Rhowch sgôr i atgyweiriad pan fyddwn ni'n anfon neges atoch chi wedyn"],
    v2: ["Take a customer survey on the Your Voice website", "Llenwch arolwg cwsmeriaid ar wefan Eich Llais"],
    v3: ["Come to a pop-up event or Talking Shop", "Dewch i ddigwyddiad neu Siop Siarad"],
    v4: ["Join a focus group, an interview panel or the Check and Challenge Team", "Ymunwch â grŵp ffocws, panel cyfweld neu'r Tîm Gwirio a Herio"],
    voiceBtn: ["Register: it takes 5 minutes", "Cofrestrwch: mae'n cymryd 5 munud"],
    s4Place: ["Across Torfaen", "Ar draws Torfaen"],
    s4Title: ["Looking for a home?", "Chwilio am gartref?"],
    s4P: ["homes in Torfaen, all kept to the Welsh Housing Quality Standard, and we're building more every year.", "o gartrefi yn Nhorfaen, i gyd yn cyrraedd Safon Ansawdd Tai Cymru, ac rydyn ni'n adeiladu mwy bob blwyddyn."],
    s4Btn: ["How to apply", "Sut i wneud cais"],
    s5Place: ["News", "Newyddion"],
    s5Title: ["Latest from Bron Afon", "Y diweddaraf gan Bron Afon"],
    n1: ["We are building 26 energy-efficient, affordable homes on the site of a former hotel in Ebbw Vale", "Rydyn ni'n adeiladu 26 o gartrefi fforddiadwy, effeithlon o ran ynni ar safle hen westy yng Nglynebwy"],
    n2: ["Access Paysuite: the new way to pay your rent and other charges", "Access Paysuite: y ffordd newydd o dalu eich rhent a thaliadau eraill"],
    n3: ["Bron Afon and Life Property Group support a local foodbank", "Bron Afon a Life Property Group yn cefnogi banc bwyd lleol"],
    allNews: ["All news", "Pob newyddion"],

    // Journeys: shared
    back: ["Back", "Yn ôl"],
    cont: ["Continue", "Parhau"],
    stepOf: ["Step {a} of {b}", "Cam {a} o {b}"],
    errTitle: ["There is a problem", "Mae problem"],
    change: ["Change", "Newid"],
    home: ["Back to the homepage", "Yn ôl i'r hafan"],
    optional: ["(optional)", "(dewisol)"],

    // Rent
    rentKind: ["Pay my rent", "Talu fy rhent"],
    rHowQ: ["How would you like to pay?", "Sut hoffech chi dalu?"],
    rHowHint: ["You can also do all of this in My Bron Afon.", "Gallwch chi hefyd wneud hyn i gyd yn Fy Bron Afon."],
    rCard: ["Pay now by card", "Talu nawr gyda cherdyn"], rCardS: ["Debit or credit card. Takes about 2 minutes.", "Cerdyn debyd neu gredyd. Tua 2 funud."],
    rDD: ["Set up a Direct Debit", "Trefnu Debyd Uniongyrchol"], rDDS: ["Pay automatically each month, so you never forget.", "Talu'n awtomatig bob mis, fel nad ydych chi byth yn anghofio."],
    rPlan: ["Set up a payment plan", "Trefnu cynllun talu"], rPlanS: ["Spread what you owe in amounts you can afford.", "Rhannu'r hyn sy'n ddyledus mewn symiau y gallwch chi eu fforddio."],
    rHelp: ["I'm struggling to pay", "Rwy'n cael trafferth talu"], rHelpS: ["Talk to us. Telling us is the first step.", "Siaradwch â ni. Dweud wrthym yw'r cam cyntaf."],
    rHowErr: ["Choose how you would like to pay", "Dewiswch sut hoffech chi dalu"],
    rRefQ: ["What is your rent reference?", "Beth yw cyfeirnod eich rhent?"],
    rRefHint: ["It's on your rent statement and in My Bron Afon.", "Mae ar eich datganiad rhent ac yn Fy Bron Afon."],
    rRefErr: ["Enter your rent reference", "Rhowch gyfeirnod eich rhent"],
    rAmtQ: ["How much would you like to pay?", "Faint hoffech chi ei dalu?"],
    rAmtHint: ["Rent free week: no rent is charged for the week starting 28 December 2026.", "Wythnos heb rent: ni chodir rhent am yr wythnos sy'n dechrau 28 Rhagfyr 2026."],
    rAmtErr: ["Enter an amount in pounds, like 95.50", "Rhowch swm mewn punnoedd, fel 95.50"],
    rCheckQ: ["Check and pay", "Gwirio a thalu"],
    rRefL: ["Rent reference", "Cyfeirnod rhent"], rAmtL: ["Amount", "Swm"],
    rPayBtn: ["Continue to secure payment", "Parhau i dalu'n ddiogel"],
    rPayNote: ["On the live site this hands you to the secure payment page (Access Paysuite from 1 April 2027). Your card details never touch the website.",
               "Ar y wefan fyw, mae hyn yn mynd â chi i'r dudalen dalu ddiogel (Access Paysuite o 1 Ebrill 2027). Dydy manylion eich cerdyn byth yn cyffwrdd â'r wefan."],
    rDoneT: ["Payment made", "Taliad wedi'i wneud"],
    rDoneRef: ["Your receipt number", "Rhif eich derbynneb"],
    rDoneP: ["We've sent a receipt by email. Your balance in My Bron Afon updates within a working day.", "Rydyn ni wedi anfon derbynneb drwy e-bost. Bydd eich balans yn Fy Bron Afon yn diweddaru o fewn diwrnod gwaith."],
    rDDT: ["Set up a Direct Debit", "Trefnu Debyd Uniongyrchol"],
    rDDP: ["Fill in our Direct Debit form and one of our team will contact you to set up a monthly payment. If you already pay by Direct Debit, it moves to Access Paysuite on 1 April 2027 and your collection date stays the same.",
           "Llenwch ein ffurflen Debyd Uniongyrchol a bydd aelod o'n tîm yn cysylltu â chi i drefnu taliad misol. Os ydych chi eisoes yn talu drwy Ddebyd Uniongyrchol, bydd yn symud i Access Paysuite ar 1 Ebrill 2027 a bydd eich dyddiad casglu yn aros yr un fath."],
    rDDBtn: ["Start the Direct Debit form", "Dechrau'r ffurflen Debyd Uniongyrchol"],
    rPlanT: ["Set up a payment plan", "Trefnu cynllun talu"],
    rPlanP: ["You can set up a plan yourself in My Bron Afon, or call our Customer Hub on 01633 620111 and a colleague will agree an affordable plan with you.",
             "Gallwch chi drefnu cynllun eich hun yn Fy Bron Afon, neu ffonio'r Hwb Cwsmeriaid ar 01633 620111 a bydd cydweithiwr yn cytuno ar gynllun fforddiadwy gyda chi."],
    rPlanBtn: ["Set up a plan in My Bron Afon", "Trefnu cynllun yn Fy Bron Afon"],
    rHelpT: ["Struggling to pay your rent?", "Cael trafferth talu eich rhent?"],
    rHelpP: ["Don't ignore it. Your Community Housing Officer can help, and our Customer Hub can set up an affordable payment plan or talk you through the support available.",
             "Peidiwch â'i anwybyddu. Gall eich Swyddog Tai Cymunedol helpu, a gall yr Hwb Cwsmeriaid drefnu cynllun talu fforddiadwy neu esbonio'r cymorth sydd ar gael."],
    rHelp1: ["Message your Community Housing Officer", "Anfon neges at eich Swyddog Tai Cymunedol"],
    rHelp2: ["Free, confidential money advice services in Torfaen", "Gwasanaethau cyngor ariannol am ddim a chyfrinachol yn Nhorfaen"],

    // Repair
    repKind: ["Report a repair", "Rhoi gwybod am atgyweiriad"],
    eQ: ["Is it an emergency?", "Ydy hi'n argyfwng?"],
    eHint: ["It's an emergency if there's a serious risk to you or your home, for example:", "Mae'n argyfwng os oes risg ddifrifol i chi neu'ch cartref, er enghraifft:"],
    e1: ["A severe roof leak", "To yn gollwng yn ddrwg"],
    e2: ["A burst pipe or no water", "Peipen wedi byrstio neu ddim dŵr"],
    e3: ["A blocked drain, or your only toilet is blocked", "Draen wedi blocio, neu eich unig doiled wedi blocio"],
    e4: ["No electricity or lights at all", "Dim trydan na golau o gwbl"],
    e5: ["No gas", "Dim nwy"],
    e6: ["No heating between 31 October and 1 May, with no other heating", "Dim gwres rhwng 31 Hydref ac 1 Mai, heb wres arall"],
    eYes: ["Yes, it's one of these", "Ydy, mae'n un o'r rhain"],
    eNo: ["No, it's not an emergency", "Nac ydy, nid yw'n argyfwng"],
    eErr: ["Tell us if it's an emergency", "Dywedwch wrthym a yw'n argyfwng"],
    eCallT: ["Call us now", "Ffoniwch ni nawr"],
    eCallP: ["Emergencies need a call so we can make things safe quickly. We aim to attend within 24 hours. Out of hours, your call goes straight to our emergency service.",
             "Mae angen galwad ar gyfer argyfyngau er mwyn i ni wneud pethau'n ddiogel yn gyflym. Ein nod yw dod o fewn 24 awr. Y tu allan i oriau, bydd eich galwad yn mynd yn syth i'n gwasanaeth brys."],
    eGas: ["<strong>Smell gas?</strong> Leave the property and call the National Gas Emergency line on <a href=\"tel:0800111999\">0800 111 999</a> first.",
           "<strong>Arogli nwy?</strong> Gadewch yr eiddo a ffoniwch y Llinell Argyfwng Nwy Genedlaethol ar <a href=\"tel:0800111999\">0800 111 999</a> yn gyntaf."],
    aQ: ["Where is the problem?", "Ble mae'r broblem?"],
    aErr: ["Choose where the problem is", "Dewiswch ble mae'r broblem"],
    pQ: ["What's the problem?", "Beth yw'r broblem?"],
    pErr: ["Choose the problem", "Dewiswch y broblem"],
    dQ: ["Tell us more", "Dywedwch fwy wrthym"],
    dLabel: ["What's happening, and since when?", "Beth sy'n digwydd, ac ers pryd?"],
    dHint: ["The more you tell us, the more likely we can fix it in one visit.", "Po fwyaf y dywedwch wrthym, y mwyaf tebygol yw y gallwn ei drwsio mewn un ymweliad."],
    dErr: ["Tell us what's happening", "Dywedwch wrthym beth sy'n digwydd"],
    dPhoto: ["Add photos", "Ychwanegu lluniau"],
    dPhotoHint: ["A photo helps our trades bring the right parts.", "Mae llun yn helpu ein crefftwyr i ddod â'r darnau cywir."],
    accQ: ["When can we get in?", "Pryd gallwn ni ddod i mewn?"],
    accTimes: ["Times that suit you", "Amseroedd sy'n gyfleus i chi"],
    accHint: ["Choose all that suit you. We'll text you to confirm a time.", "Dewiswch bob un sy'n gyfleus. Byddwn ni'n anfon neges destun i gadarnhau amser."],
    accErr: ["Choose at least one time", "Dewiswch o leiaf un amser"],
    am: ["Weekday mornings (8am to 12pm)", "Boreau yn ystod yr wythnos (8am tan 12pm)"],
    pm: ["Weekday afternoons (12pm to 5pm)", "Prynhawniau yn ystod yr wythnos (12pm tan 5pm)"],
    phoneL: ["Mobile number for text updates", "Rhif ffôn symudol ar gyfer negeseuon"],
    phoneErr: ["Enter a UK mobile number, like 07700 900123", "Rhowch rif ffôn symudol yn y DU, fel 07700 900123"],
    chkQ: ["Check your answers", "Gwiriwch eich atebion"],
    chkWhere: ["Where", "Ble"], chkWhat: ["Problem", "Problem"], chkMore: ["Details", "Manylion"], chkWhen: ["Access", "Mynediad"], chkPhone: ["Mobile", "Ffôn symudol"],
    submit: ["Report this repair", "Rhoi gwybod am yr atgyweiriad hwn"],
    doneT: ["Repair reported", "Atgyweiriad wedi'i gofnodi"],
    doneRef: ["Your repair number", "Rhif eich atgyweiriad"],
    doneP: ["We'll text you at each step. You can also follow it in My Bron Afon.", "Byddwn ni'n anfon neges atoch chi ar bob cam. Gallwch chi hefyd ei ddilyn yn Fy Bron Afon."],
    t1: ["Reported", "Wedi'i gofnodi"], t1d: ["Today", "Heddiw"],
    t2: ["Appointment booked", "Apwyntiad wedi'i drefnu"], t2d: ["We'll text you a time within 2 working days", "Byddwn ni'n anfon amser atoch chi o fewn 2 ddiwrnod gwaith"],
    t3: ["On the way", "Ar y ffordd"], t3d: ["A text when our trade sets off", "Neges pan fydd ein crefftwr yn cychwyn"],
    t4: ["Done", "Wedi'i wneud"], t4d: ["Tell us how we did in one tap", "Dywedwch wrthym sut aeth hi gydag un tap"],
    damp: ["<strong>Damp or mould:</strong> we take every report seriously and will arrange an inspection. In the meantime our self-help guide explains how to reduce condensation safely.",
           "<strong>Lleithder neu lwydni:</strong> rydyn ni'n cymryd pob adroddiad o ddifrif a byddwn ni'n trefnu archwiliad. Yn y cyfamser, mae ein canllaw hunangymorth yn esbonio sut i leihau anwedd yn ddiogel."],
    other: ["Something else", "Rhywbeth arall"],

    // Find a home
    fhT: ["Find a home with Bron Afon", "Dod o hyd i gartref gyda Bron Afon"],
    fhP: ["We have over 8,000 homes in Torfaen and are building new homes every year. You apply through Homeseeker, run with Torfaen Council.",
          "Mae gennym ni dros 8,000 o gartrefi yn Nhorfaen ac rydyn ni'n adeiladu cartrefi newydd bob blwyddyn. Rydych chi'n gwneud cais drwy Homeseeker, sy'n cael ei redeg gyda Chyngor Torfaen."],
    fh1: ["Apply on Homeseeker", "Gwneud cais ar Homeseeker"], fh1d: ["Anyone over 16 can join, apart from some groups under immigration law.", "Gall unrhyw un dros 16 ymuno, ar wahân i rai grwpiau o dan gyfraith mewnfudo."],
    fh2: ["Send your documents", "Anfon eich dogfennau"], fh2d: ["Proof of identity, address and, if needed, your right to live in the UK.", "Prawf adnabod, cyfeiriad ac, os oes angen, eich hawl i fyw yn y DU."],
    fh3: ["We assess your application", "Rydyn ni'n asesu eich cais"], fh3d: ["You're placed in a priority band and can bid for homes from us and our partners.", "Cewch eich rhoi mewn band blaenoriaeth a gallwch chi wneud cais am gartrefi gennym ni a'n partneriaid."],
    fhBtn: ["Apply on Homeseeker", "Gwneud cais ar Homeseeker"],
    fhDocsT: ["Documents you'll need", "Dogfennau y bydd eu hangen arnoch chi"],
    fhD1: ["Proof of identity for everyone in your household, such as passports or birth certificates", "Prawf adnabod i bawb yn eich cartref, fel pasbortau neu dystysgrifau geni"],
    fhD2: ["Proof of your current address, such as a recent gas or electricity bill", "Prawf o'ch cyfeiriad presennol, fel bil nwy neu drydan diweddar"],
    fhD3: ["If you're not a British citizen, evidence of your right to live in the UK", "Os nad ydych chi'n ddinesydd Prydeinig, tystiolaeth o'ch hawl i fyw yn y DU"],
    fhWaitT: ["Good to know", "Da gwybod"],
    fhWait: ["Social housing is open to everyone eligible, but some people wait many years for a home. Our garages and mutual exchange pages cover other options.",
             "Mae tai cymdeithasol ar agor i bawb sy'n gymwys, ond mae rhai pobl yn aros blynyddoedd lawer am gartref. Mae ein tudalennau garejys a chyfnewid cartref yn sôn am opsiynau eraill."],
  };

  const AREAS = {
    kitchen: { en: "Kitchen", cy: "Cegin", p: [["Tap dripping or broken", "Tap yn diferu neu wedi torri"], ["Cupboard door or drawer broken", "Drws cwpwrdd neu ddrôr wedi torri"], ["Worktop damaged", "Arwyneb gwaith wedi'i ddifrodi"], ["Extractor fan not working", "Ffan echdynnu ddim yn gweithio"]] },
    bathroom: { en: "Bathroom", cy: "Ystafell ymolchi", p: [["Toilet won't flush", "Toiled ddim yn fflysio"], ["Tap dripping or broken", "Tap yn diferu neu wedi torri"], ["Bath or shower seal leaking", "Sêl y bath neu'r gawod yn gollwng"], ["Shower not working", "Cawod ddim yn gweithio"]] },
    heating: { en: "Heating and hot water", cy: "Gwres a dŵr poeth", p: [["No hot water", "Dim dŵr poeth"], ["A radiator stays cold", "Rheiddiadur yn aros yn oer"], ["Boiler shows a fault code", "Y boeler yn dangos cod nam"], ["Timer or thermostat not working", "Amserydd neu thermostat ddim yn gweithio"]] },
    doors: { en: "Doors and windows", cy: "Drysau a ffenestri", p: [["Door won't lock", "Drws ddim yn cloi"], ["Window won't open or close", "Ffenest ddim yn agor na chau"], ["Cracked or broken glass", "Gwydr wedi cracio neu dorri"], ["Bad draught", "Drafft drwg"]] },
    walls: { en: "Walls, ceilings and floors", cy: "Waliau, nenfydau a lloriau", p: [["Crack in the plaster", "Crac yn y plastr"], ["Stain on the ceiling", "Staen ar y nenfwd"], ["Floor damaged", "Llawr wedi'i ddifrodi"]] },
    outside: { en: "Outside and garden", cy: "Y tu allan a'r ardd", p: [["Fence or gate", "Ffens neu giât"], ["Path or steps", "Llwybr neu risiau"], ["Guttering", "Cafnau"], ["Outside light", "Golau y tu allan"]] },
    damp: { en: "Damp or mould", cy: "Lleithder neu lwydni", p: [["A damp patch", "Darn llaith"], ["Black mould", "Llwydni du"], ["Condensation on windows", "Anwedd ar ffenestri"]] },
  };

  const TOWNS = ["Cwmbran", "Pontypool", "Blaenavon"];
  const TOWNS_CY = { Cwmbran: "Cwmbrân", Pontypool: "Pont-y-pŵl", Blaenavon: "Blaenafon" };

  /* ---------------- State ---------------- */
  let lang = localStorage.getItem("ba-lang") || "en";
  let notes = localStorage.getItem("ba-notes") === "1";
  const L = () => (lang === "cy" ? 1 : 0);
  const t = (k, vars) => {
    const v = S[k] ? (S[k][L()] || S[k][0]) : k;
    return vars ? v.replace(/\{(\w+)\}/g, (_, n) => vars[n]) : v;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const townName = (x) => (lang === "cy" ? (TOWNS_CY[x] || x) : x);

  const rent = { how: "", ref: "", amt: "" };
  const rep = { emergency: "", area: "", problem: "", details: "", photos: [], times: [], phone: "" };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $("#main");

  /* ---------------- Shell ---------------- */
  function applyShell() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    const lb = $("#langBtn");
    lb.textContent = lang === "cy" ? "English" : "Cymraeg";
    lb.lang = lang === "cy" ? "en" : "cy";
    lb.setAttribute("aria-label", lang === "cy" ? "Switch to English" : "Newid i'r Gymraeg");
    document.body.classList.toggle("notes-on", notes);
    const nb = $("#notesBtn");
    nb.setAttribute("aria-pressed", notes ? "true" : "false");
    nb.textContent = notes ? t("notesBtnOff") : t("notesBtn");
  }

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "cy" ? "en" : "cy";
    localStorage.setItem("ba-lang", lang);
    applyShell();
    render(false);
  });
  $("#notesBtn").addEventListener("click", () => {
    notes = !notes;
    localStorage.setItem("ba-notes", notes ? "1" : "0");
    applyShell();
    requestAnimationFrame(layoutRiver);
  });
  $("#menuBtn").addEventListener("click", (e) => {
    const m = $("#mobileMenu");
    const open = !m.classList.contains("open");
    m.classList.toggle("open", open);
    e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
  });

  const note = (en, cy) => `<p class="dnote"><b>${lang === "cy" ? "Nodyn dylunio" : "Design note"}:</b> ${lang === "cy" ? (cy || en) : en}</p>`;

  /* ---------------- Home ---------------- */
  function viewHome() {
    const town = localStorage.getItem("ba-town") || "";
    const plate = (cls, href, title, sub) => `
      <li><a class="plate ${cls}" href="${href}">
        <span class="screw-r" aria-hidden="true"></span>
        <span class="plate-title">${title}</span>
        <span class="plate-sub"><span>${sub}</span><span class="go" aria-hidden="true">→</span></span>
      </a></li>`;
    return `
    <section class="doorstep" aria-labelledby="h1">
      <div class="wrap doorstep-grid">
        <div class="doorstep-head">
          <h1 id="h1" tabindex="-1">${t("hHello")}</h1>
          <p class="lede">${t("hLede")}</p>
        </div>
        <ul class="plates">
          ${plate("plate-rent", "#/rent", t("taskRent"), t("pRentSub"))}
          ${plate("plate-repair", "#/repair", t("taskRepair"), t("pRepairSub"))}
          ${plate("plate-home", "#/find-a-home", t("taskHome"), t("pHomeSub"))}
        </ul>
        <div class="urgent">
          <p>${t("urgent")}</p>
          <a class="tel" href="tel:01633620111">01633 620111</a>
        </div>
        ${note("The three top tasks are the first thing on every screen size, set as Bron Afon's front-door plates: one tap from the homepage (WEB-02 asks for two or fewer). The emergency number sits beside them: a burst pipe should never need a search.")}
        <p class="notice-line">${t("rentFree")}</p>
      </div>
    </section>

    <section class="afon" aria-labelledby="afonH">
      <div class="wrap afon-wrap">
        <svg class="river" aria-hidden="true" focusable="false">
          <path class="r-blue" d=""/><path class="r-green" d=""/>
        </svg>

        <header class="afon-head" data-x=".9">
          <h2 id="afonH">${t("afonTitle")}</h2>
          <p>${t("afonLede")}</p>
          ${note("Bron Afon means \"riverside\", and the logo's two-tone swoosh is that river. Here it becomes the line that carries the page, drawing itself as you scroll, and the same line is the progress bar in every online journey. No other landlord can use this idea.")}
        </header>

        <article class="stop stop-towns" data-x=".88" aria-labelledby="s1">
          <p class="stop-place">${t("s1Place")}</p>
          <h3 id="s1">${t("s1Title")}</h3>
          <p class="intro">${t("s1Intro")}</p>
          <div class="towns-layout">
            <div class="towns-map">
              <svg viewBox="0 0 260 330" aria-hidden="true" focusable="false">
                <path class="tm-blue" d="M110 0 C 110 40, 30 40, 30 80 S 120 130, 120 170 S 40 220, 40 260 S 110 300, 110 330"/>
                <path class="tm-green" d="M100 0 C 100 40, 20 40, 20 80 S 110 130, 110 170 S 30 220, 30 260 S 100 300, 100 330"/>
              </svg>
              <div class="towns-pins" role="group" aria-label="${esc(t("s1Title"))}">
                ${[["Blaenavon", 22, 80], ["Pontypool", 112, 170], ["Cwmbran", 32, 260]].map(([x, px, py]) => `
                  <button type="button" class="town pin" style="left:${px}px;top:${py}px" data-town="${x}" aria-pressed="${town === x}">${townName(x)}</button>`).join("")}
              </div>
              <p class="towns-cap">${t("townsCap")}</p>
              <button type="button" class="town town-else" data-town="other" aria-pressed="${town === "other"}">${t("otherTorfaen")}</button>
            </div>
            <div class="town-panel" id="townPanel" aria-live="polite">${townPanel(town)}</div>
          </div>
          ${note("The town picker is the river itself: Blaenavon, Pontypool and Cwmbran in the order the Afon Lwyd flows. One tap shows the tenant's own officer, local events and garages, and the choice is remembered on the device (no sign-in needed).")}
        </article>

        <article class="band" data-x=".5" aria-labelledby="s2">
          <div class="band-inner">
            <p class="stop-place on-dark">${t("s2Place")}</p>
            <p class="band-date" aria-hidden="true">${lang === "cy" ? "1 Ebrill 2027" : "1 April 2027"}</p>
            <h3 id="s2">${t("s2Title")}</h3>
            <p class="intro">${t("s2Intro")}</p>
            <ul class="pay-ways">
              ${[1, 2, 3, 4, 5].map((i) => `<li><b>${t("pw" + i)}</b><span>${t("pw" + i + "d")}</span></li>`).join("")}
            </ul>
          </div>
        </article>

        <article class="stop stop-voice" data-x=".07" aria-labelledby="s3">
          <p class="stop-place">${t("s3Place")}</p>
          <h3 id="s3">${t("s3Title")}</h3>
          <p class="voice-quote">${t("s3Quote")}<small>${t("s3QuoteBy")}</small></p>
          <div class="voice-row">
            <ul class="voice-list">${[1, 2, 3, 4].map((i) => `<li>${t("v" + i)}</li>`).join("")}</ul>
            <p><a class="btn btn-green" href="#/page/your-voice">${t("voiceBtn")}</a></p>
          </div>
          ${note("REAL values in practice: Your Voice sits on the homepage, not three menus down, and every repair ends with a one-tap rating.")}
        </article>

        <article class="stop stop-homes" data-x=".3" aria-labelledby="s4">
          <figure class="homes-photo"><img src="img/Glanwern-House-outside-1536x1024.jpg" alt="Bron Afon homes at Glanwern House, with raised flower beds in front" loading="lazy" width="1536" height="1024"></figure>
          <div class="homes-text">
            <p class="stop-place">${t("s4Place")}</p>
            <h3 id="s4">${t("s4Title")}</h3>
            <p class="big-num">8,000<span>+</span></p>
            <p class="intro homes-line">${t("s4P")}</p>
            <p style="margin-top:20px"><a class="btn btn-primary" href="#/find-a-home">${t("s4Btn")}</a></p>
          </div>
        </article>

        <article class="stop stop-news" data-x=".5" aria-labelledby="s5">
          <p class="stop-place">${t("s5Place")}</p>
          <h3 id="s5">${t("s5Title")}</h3>
          <div class="news">
            <a href="#/page/news"><img src="img/County-Hall-artists-impression-x-2-768x465.jpg" alt="" loading="lazy" width="768" height="465"><h4>${t("n1")}</h4></a>
            <a href="#/rent"><div class="news-tile" aria-hidden="true"><span>Access Paysuite</span><b>${lang === "cy" ? "1 Ebrill 2027" : "1 April 2027"}</b></div><h4>${t("n2")}</h4></a>
            <a href="#/page/news"><img src="img/Image-24-768x576.jpeg" alt="" loading="lazy" width="768" height="576"><h4>${t("n3")}</h4></a>
          </div>
          <p style="margin-top:32px"><a class="btn btn-quiet" href="#/page/news">${t("allNews")}</a></p>
        </article>
      </div>
    </section>`;
  }

  function townPanel(town) {
    if (!town) return `<div class="tile tile-empty"><p>${t("townEmpty")}</p></div>`;
    const nm = town === "other" ? t("otherTorfaen") : townName(town);
    const tag = `<span class="sample-tag">${t("sample")}</span>`;
    const init = town === "other" ? "T" : town[0];
    return `
      <div class="tile">
        <div class="officer"><span class="avatar" aria-hidden="true">${init}</span>
          <div><h4>${t("officerH")} ${tag}</h4><p>${t("officerP")}</p></div></div>
        <p style="margin-top:12px"><a class="btn btn-quiet btn-sm" href="#/page/message-officer">${t("officerBtn")}</a></p>
      </div>
      <div class="tile"><h4>${t("eventH")}: ${esc(nm)} ${tag}</h4><p>${t("eventP")}</p></div>
      <div class="tile"><h4>${t("garageH")}: ${esc(nm)} ${tag}</h4><p>${t("garageP")}</p></div>`;
  }

  function bindHome() {
    $$(".town").forEach((b) => b.addEventListener("click", () => {
      const x = b.dataset.town;
      localStorage.setItem("ba-town", x);
      $$(".town").forEach((o) => o.setAttribute("aria-pressed", o === b ? "true" : "false"));
      $("#townPanel").innerHTML = townPanel(x);
      requestAnimationFrame(layoutRiver);
    }));
    const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" }) : null;
    $$(".stop, .band").forEach((s) => (io ? io.observe(s) : s.classList.add("seen")));
    layoutRiver();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutRiver);
  }

  /* ---------------- River drawing ---------------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let riverLen = 0;
  function layoutRiver() {
    const wrap = $(".afon-wrap");
    if (!wrap) return;
    const svg = $(".river", wrap);
    const W = wrap.clientWidth, H = wrap.offsetHeight;
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const wide = window.innerWidth >= 1024;
    const wr = wrap.getBoundingClientRect();
    const gutter = wide ? 0 : 14;
    const pts = [];
    $$("[data-x]", wrap).forEach((el, i, arr) => {
      const r = el.getBoundingClientRect();
      const y = r.top - wr.top + r.height / 2;
      const x = wide ? W * parseFloat(el.dataset.x) : gutter;
      pts.push([x, y]);
    });
    if (!pts.length) return;
    pts.pop(); // news: the river ends under the homes photo, before the news
    if (!wide) { const hp = $(".homes-text", wrap); if (hp) { const r = hp.getBoundingClientRect(); pts[pts.length - 1] = [gutter, r.bottom - wr.top]; } }
    let d = `M ${wide ? W * 0.9 : gutter} 0`;
    let prev = [wide ? W * 0.9 : gutter, 0];
    pts.forEach((p) => {
      const dy = p[1] - prev[1];
      d += ` C ${prev[0]} ${prev[1] + dy * 0.55}, ${p[0]} ${p[1] - dy * 0.55}, ${p[0]} ${p[1]}`;
      prev = p;
    });
    const g = $(".r-green", svg), b = $(".r-blue", svg);
    g.setAttribute("d", d); b.setAttribute("d", d);
    b.setAttribute("transform", wide ? "translate(16 10)" : "translate(7 5)");
    riverLen = g.getTotalLength();
    [g, b].forEach((p) => { p.style.strokeDasharray = riverLen; });
    onScroll();
  }
  function onScroll() {
    const wrap = $(".afon-wrap");
    if (!wrap || !riverLen) return;
    const r = wrap.getBoundingClientRect();
    let prog = (window.innerHeight * 0.75 - r.top) / r.height;
    prog = reduce.matches ? 1 : Math.max(0, Math.min(1, prog));
    $$(".river path").forEach((p) => { p.style.strokeDashoffset = riverLen * (1 - prog); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  let rz;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(layoutRiver, 120); });
  window.addEventListener("load", () => layoutRiver());

  /* ---------------- Stub pages + search ---------------- */
  const PAGES = {
    residents: ["Residents", "Preswylwyr", "Rent, repairs, gas safety, home safety, contents insurance, leaseholders, mutual exchange, pet policy and safeguarding, each as its own page.", "rent repairs gas safety insurance leaseholder mutual exchange pets safeguarding"],
    community: ["Community", "Cymuned", "Anti-social behaviour, caretaking and grounds, Community Housing Officers and community news, filtered by your town.", "anti-social behaviour asb caretaking grounds officer community news"],
    about: ["About us", "Amdanom ni", "Who we are as a community mutual, our Board, our REAL values, strategy, equality, diversity and inclusion, and reports.", "about board mutual values strategy edi reports"],
    contact: ["Contact", "Cysylltu", "The Customer Hub number and hours, a short enquiry form that routes to the right team, and how to book an office appointment.", "contact phone email office appointment hub"],
    "your-voice": ["Your Voice", "Eich Llais", "Registration for the Your Voice platform, current surveys, upcoming Talking Shops, and \"You said, we did\".", "your voice survey feedback talking shop focus group board"],
    news: ["News", "Newyddion", "All news, filterable by town and topic, with a monthly newsletter sign-up.", "news newsletter updates"],
    "message-officer": ["Message your Community Housing Officer", "Anfon neges at eich Swyddog Tai Cymunedol", "A short secure message form, sent to your named officer through My Bron Afon.", "officer message housing officer"],
    garages: ["Garages to let", "Garejys i'w gosod", "A live list of garages free now in each town, with an application form.", "garage parking storage"],
    "gas-safety": ["Gas safety", "Diogelwch nwy", "Your yearly gas safety check: why it matters, how to book or change it, and what to do if you smell gas.", "gas safety check boiler service smell gas"],
    "damp-mould": ["Damp and mould", "Lleithder a llwydni", "How to report it, what we will do and by when, and the self-help guide to reducing condensation.", "damp mould condensation black mould"],
    "mutual-exchange": ["Mutual exchange", "Cyfnewid cartref", "How to swap homes with another social housing tenant, and the steps we take.", "swap exchange move transfer"],
    careers: ["Careers", "Swyddi", "Current vacancies, what it's like to work here, and how to apply.", "jobs careers vacancies work with us"],
    accessibility: ["Accessibility statement", "Datganiad hygyrchedd", "Our WCAG 2.2 AA statement, known issues, and how to ask for information in another format.", "accessibility statement"],
    privacy: ["Privacy", "Preifatrwydd", "How we use your personal information, and your rights.", "privacy data protection"],
  };
  const SEARCH = [
    ["taskRent", "#/rent", "rent pay payment balance direct debit plan arrears paysuite allpay"],
    ["taskRepair", "#/repair", "repair repairs broken leak fix boiler heating toilet door window"],
    ["taskHome", "#/find-a-home", "home house flat apply homeseeker housing waiting list"],
    ["rHelpT", "#/rent/help", "struggling arrears debt help money advice"],
  ];
  function viewPage(slug) {
    const p = PAGES[slug];
    if (!p) return viewHome();
    return `<section class="page-hero"><div class="wrap">
      <h1 tabindex="-1" id="h1">${lang === "cy" ? p[1] : p[0]}</h1>
      <div class="card stub">
        <p class="stub-kicker">${t("stubKicker")}</p>
        <p class="stub-body">${t("stubWould")} ${esc(p[2])}</p>
      </div>
      <h2 class="stub-h2">${t("stubTry")}</h2>
      <ul class="plates plates-sm">
        <li><a class="plate plate-rent" href="#/rent"><span class="plate-title">${t("taskRent")}</span></a></li>
        <li><a class="plate plate-repair" href="#/repair"><span class="plate-title">${t("taskRepair")}</span></a></li>
        <li><a class="plate plate-home" href="#/find-a-home"><span class="plate-title">${t("taskHome")}</span></a></li>
      </ul>
    </div></section>`;
  }
  function searchItems() {
    const items = SEARCH.map(([k, href, kw]) => ({ title: t(k), href, kw }));
    Object.entries(PAGES).forEach(([slug, p]) => items.push({ title: lang === "cy" ? p[1] : p[0], href: "#/page/" + slug, kw: p[3] + " " + p[2] }));
    return items;
  }
  function viewSearch() {
    const sugg = [["sugRent", "rent"], ["sugDamp", "damp"], ["sugGas", "gas"], ["sugGarage", "garage"], ["sugBins", "anti-social"]];
    return `<section class="page-hero"><div class="wrap search-wrap">
      <h1 tabindex="-1" id="h1">${t("searchT")}</h1>
      <form role="search" class="search-form" onsubmit="return false">
        <label class="label" for="q">${t("searchL")}</label>
        <div class="search-row"><input class="input" id="q" type="search" autocomplete="off" enterkeyhint="search"></div>
      </form>
      <div class="sugg" aria-label="${esc(t("searchSugg"))}" role="group">
        ${sugg.map(([k, q]) => `<button type="button" class="town" data-q="${q}">${t(k)}</button>`).join("")}
      </div>
      <p class="search-count" id="qCount" aria-live="polite"></p>
      <ul class="results" id="results"></ul>
      ${note("Search covers pages, online journeys and self-help together (BQ1). Results appear as you type, and the top tasks rank first for words like \"rent\" or \"leak\".")}
    </div></section>`;
  }
  function bindSearch() {
    const q = $("#q"), out = $("#results"), count = $("#qCount");
    const run = () => {
      const v = q.value.trim().toLowerCase();
      if (!v) { out.innerHTML = ""; count.textContent = ""; return; }
      const words = v.split(/\s+/);
      const hits = searchItems().map((it) => {
        const hay = (it.title + " " + it.kw).toLowerCase();
        const s = words.reduce((a, w) => a + (hay.includes(w) ? (it.title.toLowerCase().includes(w) ? 3 : 1) : 0), 0) + (it.href.startsWith("#/page") ? 0 : 0.5);
        return { it, s };
      }).filter((x) => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, 8);
      count.textContent = hits.length === 1 ? t("searchN1") : hits.length ? t("searchN", { n: hits.length }) : t("searchNone");
      out.innerHTML = hits.map(({ it }) => `<li><a href="${it.href}">${esc(it.title)}</a></li>`).join("");
    };
    q.addEventListener("input", run);
    $$("[data-q]").forEach((b) => b.addEventListener("click", () => { q.value = b.dataset.q; run(); q.focus(); }));
  }

  /* ---------------- Journey helpers ---------------- */
  function progress(step, total) {
    const pct = Math.round((step / total) * 100);
    return `<div class="progress">
      <svg viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs><linearGradient id="progGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00A666"/><stop offset="1" stop-color="#0D7DBB"/></linearGradient></defs>
        <path class="bank" vector-effect="non-scaling-stroke" pathLength="100" d="M6 14 C 81 2, 131 26, 206 14 S 331 2, 406 14 S 531 26, 594 14"/>
        <path class="flow" vector-effect="non-scaling-stroke" pathLength="100" style="stroke-dasharray:100;stroke-dashoffset:${100 - pct}" d="M6 14 C 81 2, 131 26, 206 14 S 331 2, 406 14 S 531 26, 594 14"/>
      </svg>
      <p class="step-label">${t("stepOf", { a: step, b: total })}</p>
    </div>`;
  }
  const backLink = (href) => `<a class="back" href="${href}"><span aria-hidden="true">←</span> ${t("back")}</a>`;
  function errorSummary(errs) {
    if (!errs.length) return "";
    return `<div class="error-summary" role="alert" tabindex="-1" id="errSum">
      <h2>${t("errTitle")}</h2>
      <ul>${errs.map((e) => `<li><a href="#${e.id}" data-focus="${e.id}">${esc(e.msg)}</a></li>`).join("")}</ul>
    </div>`;
  }
  const radio = (name, val, label, sub, checked) => `
    <div class="choice"><input type="radio" id="${name}-${val}" name="${name}" value="${val}" ${checked ? "checked" : ""}>
      <label for="${name}-${val}"><span>${label}${sub ? `<small>${sub}</small>` : ""}</span></label></div>`;
  const check = (name, val, label, checked) => `
    <div class="choice"><input type="checkbox" id="${name}-${val}" name="${name}" value="${val}" ${checked ? "checked" : ""}>
      <label for="${name}-${val}"><span>${label}</span></label></div>`;
  const fieldErr = (errs, id) => { const e = errs.find((x) => x.id === id); return e ? `<span class="error-msg" id="${id}-err"><span class="sr-only">Error: </span>${esc(e.msg)}</span>` : ""; };
  const hasErr = (errs, id) => (errs.some((x) => x.id === id) ? " has-error" : "");

  function shell(kind, step, total, backHref, inner) {
    return `<section class="journey"><div class="wrap">
      ${backHref ? backLink(backHref) : ""}
      ${step ? progress(step, total) : ""}
      <p class="journey-kind">${kind}</p>
      ${inner}
    </div></section>`;
  }

  /* ---------------- Rent journey ---------------- */
  function viewRent(step, errs = []) {
    const K = t("rentKind");
    if (step === "how" || !step) {
      return shell(K, 1, 4, "#/", `
        <form novalidate data-form="rent-how">
          ${errorSummary(errs)}
          <fieldset class="${hasErr(errs, "how-card").trim()}" ${errs.length ? 'aria-describedby="how-card-err"' : ""}>
            <legend><h1 tabindex="-1" id="h1">${t("rHowQ")}</h1></legend>
            <p class="hint">${t("rHowHint")}</p>
            ${fieldErr(errs, "how-card")}
            <div class="choices">
              ${radio("how", "card", t("rCard"), t("rCardS"), rent.how === "card")}
              ${radio("how", "dd", t("rDD"), t("rDDS"), rent.how === "dd")}
              ${radio("how", "plan", t("rPlan"), t("rPlanS"), rent.how === "plan")}
              ${radio("how", "help", t("rHelp"), t("rHelpS"), rent.how === "help")}
            </div>
          </fieldset>
          ${note("The same wavy line as the homepage river shows progress. One question per page, plain English, and \"I'm struggling to pay\" sits beside paying, not hidden in a help section.")}
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "ref") {
      return shell(K, 2, 4, "#/rent", `
        <form novalidate data-form="rent-ref">
          ${errorSummary(errs)}
          <div class="field${hasErr(errs, "ref")}">
            <h1 tabindex="-1" id="h1"><label for="ref">${t("rRefQ")}</label></h1>
            <p class="hint" id="ref-hint">${t("rRefHint")}</p>
            ${fieldErr(errs, "ref")}
            <input class="input" id="ref" name="ref" autocomplete="off" spellcheck="false" value="${esc(rent.ref)}" aria-describedby="ref-hint${errs.length ? " ref-err" : ""}">
          </div>
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "amount") {
      return shell(K, 3, 4, "#/rent/ref", `
        <form novalidate data-form="rent-amount">
          ${errorSummary(errs)}
          <div class="field${hasErr(errs, "amt")}">
            <h1 tabindex="-1" id="h1"><label for="amt">${t("rAmtQ")}</label></h1>
            <p class="hint" id="amt-hint">${t("rAmtHint")}</p>
            ${fieldErr(errs, "amt")}
            <div class="money"><span aria-hidden="true">£</span><input class="input" id="amt" name="amt" inputmode="decimal" value="${esc(rent.amt)}" aria-describedby="amt-hint${errs.length ? " amt-err" : ""}"></div>
          </div>
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "check") {
      return shell(K, 4, 4, "#/rent/amount", `
        <h1 tabindex="-1" id="h1">${t("rCheckQ")}</h1>
        <div class="card">
          <dl class="summary">
            <div><dt>${t("rRefL")}</dt><dd>${esc(rent.ref)}</dd><dd><a href="#/rent/ref">${t("change")}<span class="sr-only"> ${t("rRefL")}</span></a></dd></div>
            <div><dt>${t("rAmtL")}</dt><dd>£${esc(Number(rent.amt).toFixed(2))}</dd><dd><a href="#/rent/amount">${t("change")}<span class="sr-only"> ${t("rAmtL")}</span></a></dd></div>
          </dl>
          <p class="callout callout-info">${t("rPayNote")}</p>
          <div class="actions"><button type="button" class="btn btn-green" data-send="#/rent/done">${t("rPayBtn")}</button></div>
        </div>`);
    }
    if (step === "done") {
      const no = "BA-P-" + String(Math.floor(100000 + Math.random() * 899999));
      return shell(K, 0, 0, "", `
        <div class="confirm-panel"><h1 tabindex="-1" id="h1">${t("rDoneT")}</h1>
          <p class="ref">${t("rDoneRef")}<b>${no}</b></p></div>
        <p style="margin-top:24px;font-size:18px">${t("rDoneP")}</p>
        <div class="actions"><a class="btn btn-quiet" href="#/">${t("home")}</a></div>`);
    }
    const info = { dd: ["rDDT", "rDDP", "rDDBtn"], plan: ["rPlanT", "rPlanP", "rPlanBtn"] }[step];
    if (info) {
      return shell(K, 0, 0, "#/rent", `
        <h1 tabindex="-1" id="h1">${t(info[0])}</h1>
        <p style="margin-top:16px;font-size:18px;max-width:60ch">${t(info[1])}</p>
        <div class="actions"><a class="btn btn-primary" href="#/page/residents">${t(info[2])}</a></div>`);
    }
    if (step === "help") {
      return shell(K, 0, 0, "#/rent", `
        <h1 tabindex="-1" id="h1">${t("rHelpT")}</h1>
        <p style="margin-top:16px;font-size:18px;max-width:60ch">${t("rHelpP")}</p>
        <div class="card">
          <p style="font-size:18px">${lang === "cy" ? "Ffoniwch yr Hwb Cwsmeriaid" : "Call our Customer Hub"}</p>
          <a class="call-now" href="tel:01633620111">01633 620111</a>
          <div class="actions">
            <a class="btn btn-primary" href="#/page/message-officer">${t("rHelp1")}</a>
            <a class="btn btn-quiet" href="#/page/residents">${t("rHelp2")}</a>
          </div>
        </div>`);
    }
    return viewRent("how");
  }

  function submitRent(form) {
    const kind = form.dataset.form;
    if (kind === "rent-how") {
      const v = (form.querySelector("input[name=how]:checked") || {}).value;
      if (!v) return render(true, [{ id: "how-card", msg: t("rHowErr") }]);
      rent.how = v;
      go({ card: "#/rent/ref", dd: "#/rent/dd", plan: "#/rent/plan", help: "#/rent/help" }[v]);
    }
    if (kind === "rent-ref") {
      const v = form.ref.value.trim();
      if (!v) return render(true, [{ id: "ref", msg: t("rRefErr") }]);
      rent.ref = v; go("#/rent/amount");
    }
    if (kind === "rent-amount") {
      const v = form.amt.value.trim().replace(/^£/, "").replace(/,/g, "");
      if (!/^\d+(\.\d{1,2})?$/.test(v) || Number(v) <= 0) return render(true, [{ id: "amt", msg: t("rAmtErr") }]);
      rent.amt = v; go("#/rent/check");
    }
  }

  /* ---------------- Repair journey ---------------- */
  const TOTAL = 6;
  function viewRepair(step, errs = []) {
    const K = t("repKind");
    if (!step || step === "emergency") {
      return shell(K, 1, TOTAL, "#/", `
        <form novalidate data-form="rep-emergency">
          ${errorSummary(errs)}
          <fieldset class="${hasErr(errs, "em-yes").trim()}">
            <legend><h1 tabindex="-1" id="h1">${t("eQ")}</h1></legend>
            <p class="hint">${t("eHint")}</p>
            <ul class="emergency-list">${[1, 2, 3, 4, 5, 6].map((i) => `<li>${t("e" + i)}</li>`).join("")}</ul>
            ${fieldErr(errs, "em-yes")}
            <div class="choices grid-2" style="margin-top:20px">
              ${radio("em", "yes", t("eYes"), "", rep.emergency === "yes")}
              ${radio("em", "no", t("eNo"), "", rep.emergency === "no")}
            </div>
          </fieldset>
          ${note("Emergencies are caught at step one and sent to a phone call, using Bron Afon's own published list, so an urgent job is never left in an online queue.")}
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "call") {
      return shell(K, 0, 0, "#/repair", `
        <div class="card" style="border-top:8px solid var(--red-700)">
          <h1 tabindex="-1" id="h1">${t("eCallT")}</h1>
          <a class="call-now" href="tel:01633620111">01633 620111</a>
          <p style="margin-top:12px;font-size:18px">${t("eCallP")}</p>
          <p class="callout callout-red">${t("eGas")}</p>
        </div>`);
    }
    if (step === "area") {
      return shell(K, 2, TOTAL, "#/repair", `
        <form novalidate data-form="rep-area">
          ${errorSummary(errs)}
          <fieldset>
            <legend><h1 tabindex="-1" id="h1">${t("aQ")}</h1></legend>
            ${fieldErr(errs, "area-kitchen")}
            <div class="choices grid-2" style="margin-top:20px">
              ${Object.keys(AREAS).map((k) => radio("area", k, AREAS[k][lang] || AREAS[k].en, "", rep.area === k)).join("")}
            </div>
          </fieldset>
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "problem") {
      const a = AREAS[rep.area] || AREAS.kitchen;
      const opts = a.p.map((p, i) => radio("prob", "p" + i, p[L()], "", rep.problem === "p" + i)).join("") + radio("prob", "other", t("other"), "", rep.problem === "other");
      return shell(K, 3, TOTAL, "#/repair/area", `
        <form novalidate data-form="rep-problem">
          ${errorSummary(errs)}
          <fieldset>
            <legend><h1 tabindex="-1" id="h1">${t("pQ")}</h1></legend>
            <p class="hint">${esc(a[lang] || a.en)}</p>
            ${fieldErr(errs, "prob-p0")}
            <div class="choices" style="margin-top:20px">${opts}</div>
          </fieldset>
          ${rep.area === "damp" ? `<p class="callout callout-warn">${t("damp")}</p>` : ""}
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "details") {
      return shell(K, 4, TOTAL, "#/repair/problem", `
        <form novalidate data-form="rep-details">
          ${errorSummary(errs)}
          <h1 tabindex="-1" id="h1">${t("dQ")}</h1>
          <div class="card">
            <div class="field${hasErr(errs, "details")}">
              <label class="label" for="details">${t("dLabel")}</label>
              <p class="hint" id="details-hint">${t("dHint")}</p>
              ${fieldErr(errs, "details")}
              <textarea class="textarea" id="details" name="details" aria-describedby="details-hint">${esc(rep.details)}</textarea>
            </div>
            <div class="field">
              <label class="label" for="photos">${t("dPhoto")} <span style="font-weight:400">${t("optional")}</span></label>
              <p class="hint" id="photos-hint">${t("dPhotoHint")}</p>
              <input class="input" type="file" id="photos" name="photos" accept="image/*" multiple aria-describedby="photos-hint" style="padding:10px">
              <div class="photo-preview" id="photoPrev">${rep.photos.map((u) => `<img src="${u}" alt="">`).join("")}</div>
            </div>
          </div>
          ${note("Photos open the phone camera directly. In the prototype they stay on your device; in the live build they go to Bron Afon's repairs system with the job.")}
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "access") {
      return shell(K, 5, TOTAL, "#/repair/details", `
        <form novalidate data-form="rep-access">
          ${errorSummary(errs)}
          <h1 tabindex="-1" id="h1">${t("accQ")}</h1>
          <div class="card">
            <fieldset class="field${hasErr(errs, "times-am")}">
              <legend class="label">${t("accTimes")}</legend>
              <p class="hint">${t("accHint")}</p>
              ${fieldErr(errs, "times-am")}
              <div class="choices">${check("times", "am", t("am"), rep.times.includes("am"))}${check("times", "pm", t("pm"), rep.times.includes("pm"))}</div>
            </fieldset>
            <div class="field${hasErr(errs, "phone")}">
              <label class="label" for="phone">${t("phoneL")}</label>
              ${fieldErr(errs, "phone")}
              <input class="input" style="max-width:20ch" type="tel" id="phone" name="phone" autocomplete="tel" inputmode="tel" value="${esc(rep.phone)}">
            </div>
          </div>
          <div class="actions"><button class="btn btn-primary" type="submit">${t("cont")}</button></div>
        </form>`);
    }
    if (step === "check") {
      const a = AREAS[rep.area] || AREAS.kitchen;
      const prob = rep.problem === "other" ? t("other") : (a.p[Number(rep.problem.slice(1))] || [""])[L()];
      const row = (k, v, href) => `<div><dt>${t(k)}</dt><dd>${v}</dd><dd><a href="${href}">${t("change")}<span class="sr-only"> ${t(k)}</span></a></dd></div>`;
      return shell(K, 6, TOTAL, "#/repair/access", `
        <h1 tabindex="-1" id="h1">${t("chkQ")}</h1>
        <div class="card">
          <dl class="summary">
            ${row("chkWhere", esc(a[lang] || a.en), "#/repair/area")}
            ${row("chkWhat", esc(prob), "#/repair/problem")}
            ${row("chkMore", esc(rep.details) + (rep.photos.length ? ` <br><small>${rep.photos.length} ${lang === "cy" ? "llun" : rep.photos.length === 1 ? "photo" : "photos"}</small>` : ""), "#/repair/details")}
            ${row("chkWhen", rep.times.map((x) => esc(t(x))).join("<br>"), "#/repair/access")}
            ${row("chkPhone", esc(rep.phone), "#/repair/access")}
          </dl>
          <div class="actions"><button type="button" class="btn btn-green" data-send="#/repair/done">${t("submit")}</button></div>
        </div>`);
    }
    if (step === "done") {
      const no = "BA-R-" + String(Math.floor(100000 + Math.random() * 899999));
      return shell(K, 0, 0, "", `
        <div class="confirm-panel"><h1 tabindex="-1" id="h1">${t("doneT")}</h1>
          <p class="ref">${t("doneRef")}<b>${no}</b></p></div>
        <p style="margin-top:24px;font-size:18px">${t("doneP")}</p>
        <div class="card">
          <ol class="tracker" id="tracker"><span class="fill" aria-hidden="true"></span>
            <li class="done"><b>${t("t1")}</b><span>${t("t1d")}</span></li>
            <li class="now"><b>${t("t2")}</b><span>${t("t2d")}</span></li>
            <li><b>${t("t3")}</b><span>${t("t3d")}</span></li>
            <li><b>${t("t4")}</b><span>${t("t4d")}</span></li>
          </ol>
          ${note("The river line again, as a tracker like a parcel delivery. Each stage is a status from the repairs system, sent by text, so fewer people need to ring to ask \"when are you coming?\".")}
        </div>
        <div class="actions"><a class="btn btn-quiet" href="#/">${t("home")}</a></div>`);
    }
    return viewRepair("emergency");
  }

  function submitRepair(form) {
    const kind = form.dataset.form;
    const val = (n) => (form.querySelector(`input[name=${n}]:checked`) || {}).value;
    if (kind === "rep-emergency") {
      const v = val("em");
      if (!v) return render(true, [{ id: "em-yes", msg: t("eErr") }]);
      rep.emergency = v; go(v === "yes" ? "#/repair/call" : "#/repair/area");
    }
    if (kind === "rep-area") {
      const v = val("area");
      if (!v) return render(true, [{ id: "area-kitchen", msg: t("aErr") }]);
      if (v !== rep.area) rep.problem = "";
      rep.area = v; go("#/repair/problem");
    }
    if (kind === "rep-problem") {
      const v = val("prob");
      if (!v) return render(true, [{ id: "prob-p0", msg: t("pErr") }]);
      rep.problem = v; go("#/repair/details");
    }
    if (kind === "rep-details") {
      const v = form.details.value.trim();
      rep.details = v;
      if (!v) return render(true, [{ id: "details", msg: t("dErr") }]);
      go("#/repair/access");
    }
    if (kind === "rep-access") {
      const times = $$("input[name=times]:checked", form).map((i) => i.value);
      const phone = form.phone.value.trim();
      rep.times = times; rep.phone = phone;
      const errs = [];
      if (!times.length) errs.push({ id: "times-am", msg: t("accErr") });
      if (!/^(\+447|07)\d{9}$/.test(phone.replace(/[\s-]/g, ""))) errs.push({ id: "phone", msg: t("phoneErr") });
      if (errs.length) return render(true, errs);
      go("#/repair/check");
    }
  }

  /* ---------------- Find a home ---------------- */
  function viewFindHome() {
    return `
    <section class="page-hero"><div class="wrap">
      <h1 tabindex="-1" id="h1">${t("fhT")}</h1>
      <p>${t("fhP")}</p>
      <ol class="steps">
        <li><b>${t("fh1")}</b>${t("fh1d")}</li>
        <li><b>${t("fh2")}</b>${t("fh2d")}</li>
        <li><b>${t("fh3")}</b>${t("fh3d")}</li>
      </ol>
      <div class="actions"><a class="btn btn-primary" href="https://www.torfaenhomeseeker.org.uk/" rel="noopener" target="_blank">${t("fhBtn")} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a></div>
      ${note("Three real steps, numbered because they are a sequence. The application itself stays on Homeseeker (run with Torfaen Council); this page makes sure people arrive with the right documents.")}
      <div class="content-cols">
        <div>
          <h2>${t("fhDocsT")}</h2>
          <ul><li>${t("fhD1")}</li><li>${t("fhD2")}</li><li>${t("fhD3")}</li></ul>
          <h2 style="margin-top:40px">${t("fhWaitT")}</h2>
          <p style="margin-top:12px">${t("fhWait")}</p>
        </div>
        <div><img src="img/Garages-768x609.jpg" alt="" loading="lazy" style="border-radius:20px;width:100%;aspect-ratio:4/3;object-fit:cover" width="768" height="609">
        </div>
      </div>
    </div></section>`;
  }

  /* ---------------- Router ---------------- */
  function route() {
    const h = location.hash.replace(/^#/, "") || "/";
    const parts = h.split("/").filter(Boolean);
    return { page: parts[0] || "", step: parts[1] || "" };
  }
  function go(hash) { location.hash = hash; }

  function render(focusFirst = true, errs = []) {
    const { page, step } = route();
    let html;
    if (page === "rent") html = viewRent(step, errs);
    else if (page === "repair") html = viewRepair(step, errs);
    else if (page === "find-a-home") html = viewFindHome();
    else if (page === "page") html = viewPage(step);
    else if (page === "search") html = viewSearch();
    else html = viewHome();
    main.innerHTML = html;
    document.title = ($("#h1") ? $("#h1").textContent.trim() + " · " : "") + (lang === "cy" ? "Prototeip gwefan Bron Afon" : "Bron Afon website prototype");

    // bind
    document.documentElement.classList.toggle("js-reveal", !page && !reduce.matches);
    if (!page || (page === "page" && !PAGES[step])) bindHome();
    if (page === "search") bindSearch();
    $$(".main-nav a, .mobile-menu a").forEach((a) => {
      const hp = (a.getAttribute("href") || "").replace(/^#/, "");
      const cur = hp !== "/" && ("/" + page + (step ? "/" + step : "")).startsWith(hp);
      if (cur) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $$("[data-send]", main).forEach((btn) => btn.addEventListener("click", () => {
      btn.setAttribute("aria-busy", "true"); btn.classList.add("is-busy"); btn.textContent = t("sending");
      setTimeout(() => go(btn.dataset.send), 700);
    }));
    $$("form[data-form]", main).forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      f.dataset.form.startsWith("rent") ? submitRent(f) : submitRepair(f);
    }));
    $$("[data-focus]", main).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.focus);
      if (el) { el.focus(); el.scrollIntoView({ block: "center" }); }
    }));
    const ph = $("#photos");
    if (ph) ph.addEventListener("change", () => {
      rep.photos = Array.from(ph.files).slice(0, 4).map((f) => URL.createObjectURL(f));
      $("#photoPrev").innerHTML = rep.photos.map((u) => `<img src="${u}" alt="">`).join("");
    });
    const tr = $("#tracker .fill");
    if (tr) requestAnimationFrame(() => { setTimeout(() => { tr.style.height = "34%"; }, 150); });

    // close mobile menu
    $("#mobileMenu").classList.remove("open");
    $("#menuBtn").setAttribute("aria-expanded", "false");

    if (errs.length) {
      const s = $("#errSum"); if (s) { s.focus(); s.scrollIntoView({ block: "start" }); }
    } else if (focusFirst) {
      window.scrollTo(0, 0);
      if (page) { const h1 = $("#h1"); if (h1) h1.focus({ preventScroll: true }); }
    }
  }

  $(".skip").addEventListener("click", (e) => { e.preventDefault(); main.focus(); main.scrollIntoView(); });
  window.addEventListener("hashchange", () => render(true));
  applyShell();
  render(false);
})();
