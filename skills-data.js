/* ============================================================
   Roland & Miga — Command Center : LIVE SKILL DATA
   ------------------------------------------------------------
   This file is regenerated from Roland's current installed
   skills. To refresh it, say to Claude:  "refresh my command center"
   The HTML loads this automatically; if it's missing, the HTML
   falls back to its built-in copy.
   ============================================================ */
window.RM_DATA = {
  generated: "4 Jun 2026",
  STAGES: [
    {id:"run-day",num:"1",color:"#A4E83C",title:"Run the day",sub:"Start here — your morning sweep and weekly planning",skills:[
      {name:"Daily Driver",skill:"roland-miga-daily-driver",tag:"Daily sweep",
       desc:"Your recurring agency sweep — the actions that get missed: live placements, client & candidate outreach, follow-ups gone quiet, open vacancies, admin.",
       when:"First thing every working day. Walks each section, drafts the action or hands off to a specialist skill, logs everything, ends with an action card.",
       produces:["Action card","Activity log"],triggers:["run my daily","what should I do today","run the sweep"],related:["roland-miga-pipeline-review"]},
      {name:"Pipeline Review",skill:"roland-miga-pipeline-review",tag:"Monday 20-min",
       desc:"Monday sweep of every live deal across the 9 funnel stages, traffic-lighted by movement, with a weighted 30/60/90-day revenue forecast.",
       when:"Monday morning, or any time you ask 'where am I this week?'. Turns daily firefighting into a forecast — what's hot, what's stuck.",
       produces:["Forecast","RAG board"],triggers:["run my pipeline","Monday review","forecast my next 90 days"],related:["roland-miga-daily-driver","roland-miga-post-mortem"]}
    ]},
    {id:"win",num:"2",color:"#2DD8E0",title:"Win clients",sub:"Business development, outreach and closing the garage",skills:[
      {name:"BD Outreach",skill:"roland-miga-bd-outreach",tag:"Cold outreach pack",
       desc:"Turns a target garage into a ready-to-send pack — prospect brief, the Empty-Bay cost angle in their own numbers, and copy-paste cold emails, LinkedIn notes and phone openers in your voice.",
       when:"Going after a named garage/group, or running your Top 10. You send — this writes.",
       produces:["5-email sequence","LinkedIn note","Phone opener"],triggers:["build my BD outreach","I'm going after [garage]","do my Top 10","write the cold email for [garage]"],related:["roland-miga-diagnostic-call","roland-miga-linkedin-dm-engine"]},
      {name:"LinkedIn DM Engine",skill:"roland-miga-linkedin-dm-engine",tag:"Daily 10 DMs",
       desc:"Builds your daily DM pack — 5 garage owners (BD) + 5 technicians (nurture). Reads prior history so cold openers skip people already talking, drafts each in your voice as unsent drafts.",
       when:"Daily LinkedIn outreach. You always click Send manually — it never auto-sends.",
       produces:["10 drafted DMs","Calendar reminders"],triggers:["run my LinkedIn DMs","build today's DM pack","do my daily DMs"],related:["roland-miga-bd-outreach"]},
      {name:"Diagnostic Call",skill:"roland-miga-diagnostic-call",tag:"The client close",
       desc:"Runs your free 15-minute hiring Diagnostic Call — built as a diagnosis, not a pitch. Preps you, gives a LIVE call console (six beats, a live Empty-Bay calculator, one-tap objection answers), then debriefs.",
       when:"Whenever a garage owner call is booked. The conversation that turns a call into a signed client.",
       produces:["Live call console","Debrief + next step"],triggers:["I've got a diagnostic call","prep me for a call","run my call"],related:["client-sales-skill","roland-miga-bd-outreach"]},
      {name:"Client Sales",skill:"client-sales-skill",tag:"Sell the role",
       desc:"Sales execution for warm clients — sell a vacancy, explain the cost of inaction, pull the pain, handle objections, structure the close around a specific role.",
       when:"When an existing (VRS) client sits on a vacancy and you need commitment. Paste the job spec and ask what to say.",
       produces:["Sales script","Objection answers"],triggers:["sell the job","pull the pain","client won't commit","help me sell this"],related:["roland-miga-diagnostic-call"]}
    ]},
    {id:"fill",num:"3",color:"#B8F040",title:"Fill the role",sub:"Source the techs, screen them, package them for the client",skills:[
      {name:"Source & Screen",skill:"roland-miga-source-and-screen",tag:"Sourcing pack",
       desc:"Turns a vacancy into a ready-to-work pack — tightened spec, boolean strings (LinkedIn/Indeed/Google), a 'where to look' map, copy-paste outreach, and a screening scorecard that reads real workshop ability.",
       when:"The moment you've got a role to fill. You run the searches — this does the thinking. Logs the vacancy.",
       produces:["Boolean strings","Outreach","Screening scorecard"],triggers:["I've got a job to fill","find me a tech","build me the search","screen this candidate"],related:["roland-miga-submission-profile","roland-miga-temp-contract"]},
      {name:"Submission Profile",skill:"roland-miga-submission-profile",tag:"One-pager",
       desc:"Turns a screened tech into a sharp one-pager a workshop owner reads and says 'yes, get them in'. Your verdict, real ability, tickets, the commercial line, one honest flag, fee + next step. Holds back surname/contact until they commit.",
       when:"After you've screened someone and want to put them forward.",
       produces:["Branded HTML page","Word .docx"],triggers:["submit this candidate","build me a profile","package this candidate"],related:["roland-miga-placement-closer","roland-miga-source-and-screen"]}
    ]},
    {id:"close",num:"4",color:"#5BE5EC",title:"Close & keep the placement",sub:"Interview → offer → start day → retention. Protect the fee.",skills:[
      {name:"Placement Closer",skill:"roland-miga-placement-closer",tag:"Yes → started",
       desc:"Closes the gap from 'yes, get them in' to 'started day 1'. Coordinates the walk-around, brokers the offer (you as buffer on money), locks 7-day terms before submission, chases the start day so nobody ghosts.",
       when:"When a client wants to interview or make an offer — the highest-leverage moment in the stack.",
       produces:["Offer broker plan","Locked terms"],triggers:["client wants to interview","they want to make an offer","candidate accepted — what next","candidate is wobbling"],related:["roland-miga-retention-sequence","roland-miga-invoice-collection","roland-miga-submission-profile"]},
      {name:"Retention Sequence",skill:"roland-miga-retention-sequence",tag:"Day 1/7/30/60",
       desc:"Runs the 4-touchpoint retention sequence after a placement starts. Protects the placement and the fee, and at day 60 asks for the testimonial and next vacancy — one placement into three.",
       when:"From the candidate's start day onward. Catches early drop-out risk; converts a placement into repeat business.",
       produces:["4 touchpoint scripts","Testimonial ask"],triggers:["the candidate started","day 7 check-in","day 30 follow-up","ask for the testimonial"],related:["roland-miga-invoice-collection","roland-miga-placement-closer"]},
      {name:"Temp & Contract",skill:"roland-miga-temp-contract",tag:"Temp · contract · temp-to-perm",
       desc:"Handles temp, contract and temp-to-perm placements (RFS partnership). Three modes: fast cover, fixed-term project work, and the 16-week rule as a risk-free trial-hire pitch.",
       when:"When a client signals urgency without commitment, or interest in 'try before you buy'. Holiday/sickness cover or EV-transition project roles.",
       produces:["RFS handoff","IR35 check"],triggers:["temp placement","contract role","temp-to-perm","16-week rule","holiday cover"],related:["roland-miga-source-and-screen"]},
      {name:"Post-Mortem",skill:"roland-miga-post-mortem",tag:"Learn from losses",
       desc:"A 6-question debrief on every lost deal — dead briefs, ghosted candidates, no-show interviews, failed offers, early drop-outs. Logs each loss tagged by stage and failure mode so patterns surface fast.",
       when:"Any time a deal dies. The skill nobody builds because it stings — and the one that compounds fastest.",
       produces:["Tagged loss log","Pattern insight"],triggers:["I lost this one","deal died","candidate ghosted","post-mortem","log the loss"],related:["roland-miga-pipeline-review"]}
    ]},
    {id:"paid",num:"5",color:"#A4E83C",title:"Get paid",sub:"Invoice on start day, hold your terms, chase the fee",skills:[
      {name:"Invoice & Collection",skill:"roland-miga-invoice-collection",tag:"Cash in",
       desc:"Generates and sends the invoice on the candidate's start day, runs the 7-day terms collection sequence, and handles payment-terms objections without folding.",
       when:"On every start day, through to payment. Protects your 7-day terms with confidence-led scripts, not apologies.",
       produces:["Invoice","7-day chase sequence"],triggers:["send the invoice","chase the fee","they haven't paid","invoice overdue","client wants 30 days"],related:["roland-miga-placement-closer","roland-miga-retention-sequence"]}
    ]},
    {id:"grow",num:"6",color:"#2DD8E0",title:"Grow your name",sub:"Content, video and social that attract clients and candidates",skills:[
      {name:"Content Engine",skill:"roland-miga-content-engine",tag:"Month of content",
       desc:"Builds a complete month of branded social content — 10 posts (5 six-slide carousels + 5 pull-quote singles), the GoHighLevel-ready CSV, and the upload guide. Your logo, brand colours, workshop voice.",
       when:"When you want next month's content batch, scheduled posts, or a GHL Social Planner upload.",
       produces:["10 posts","GHL CSV","Upload guide"],triggers:["build me next month's content","build the next batch","do another month"],related:["roland-miga-video-engine","social-media-manager"]},
      {name:"Video Engine",skill:"roland-miga-video-engine",tag:"Scripts & ideas",
       desc:"Creates video content four ways: script-to-video briefs, short-form scripts (Reels/TikTok/Shorts), talking-head scripts for one-take delivery, and repurposing a transcript into a clip map.",
       when:"When you want a video idea, a script, a shot list, or to turn a long video into clips.",
       produces:["Shot list","Short-form scripts","Clip map"],triggers:["turn this into a video","give me a video idea","talking head script","what can I film"],related:["roland-miga-video-edit","roland-miga-content-engine"]},
      {name:"Video Edit",skill:"roland-miga-video-edit",tag:"CapCut workflow",
       desc:"End-to-end mobile editing — CapCut setup, auto captions, your black-and-green brand styling, hook overlays, export settings, and platform-ready copy-paste descriptions.",
       when:"When you've filmed something and need to edit, caption, brand and post it.",
       produces:["Edited video","Platform descriptions"],triggers:["edit my video","add captions","video description","brand my video"],related:["roland-miga-video-engine"]},
      {name:"Social Media Manager",skill:"social-media-manager",tag:"General social",
       desc:"General-purpose AI social media manager for planning and managing posts across platforms.",
       when:"For broader social management beyond the structured monthly batch.",
       produces:["Post plan"],triggers:["manage my social media","plan my posts"],related:["roland-miga-content-engine"]}
    ]},
    {id:"diag",num:"7",color:"#B8F040",title:"Diagnostics edge",sub:"Your 25 years under the bonnet, on tap",skills:[
      {name:"Auto Diagnostics Co-Diag",skill:"auto-diagnostics-codiag",tag:"Fault diagnosis",
       desc:"Co-diagnostic mode for vehicle faults — vehicle ID, online TSB/recall research, narrowing questions, prioritised cause analysis, and a neutrally-branded A4 customer report PDF. DTCs, misfires, immobiliser/PATS, injector coding.",
       when:"Any workshop diagnostic scenario — a complaint, fault codes, a reg/VIN, an intermittent fault. The technical edge no other recruiter has.",
       produces:["Cause analysis","A4 report PDF"],triggers:["let's diagnose","got a fault on","customer brought in","co-diag"],related:[]}
    ]},
    {id:"admin",num:"8",color:"#A8A8A8",title:"Find things & tidy up",sub:"Locate the right asset and keep the workspace clean",skills:[
      {name:"Find Asset",skill:"roland-miga-find-asset",tag:"Locate a file",
       desc:"Finds the right file in your 200+ document library by what you're TRYING to do, not by filename. Returns the single best asset, its path, a one-line why, and two runners-up.",
       when:"When you know you've got something but can't remember where — 'I'm cold-emailing a garage, what do I use?'",
       produces:["Best file + path","2 runners-up"],triggers:["find me the asset for [task]","which file do I need for [task]","where's my [thing]"],related:[]},
      {name:"Chat Organiser",skill:"roland-miga-chat-organiser",tag:"Tidy chats",
       desc:"Audits your loose Claude chats and produces a project-filing plan. Re-reads your actual chats and projects each run, then gives a grouped filing plan (printable checklist on request).",
       when:"Monthly housekeeping — 'sort my chats', 'tidy up my conversations'.",
       produces:["Filing plan","Printable checklist"],triggers:["sort my chats","organise my conversations","where should these chats live"],related:[]},
      {name:"Consolidate Memory",skill:"consolidate-memory",tag:"Memory upkeep",
       desc:"A reflective pass over Claude's memory files — merges duplicates, fixes stale facts, prunes the index so what Claude remembers about you stays accurate.",
       when:"Occasionally, to keep Claude's long-term memory of you clean and correct.",
       produces:["Cleaned memory index"],triggers:["consolidate my memory","tidy up what you remember"],related:[]}
    ]}
  ],
  PICKER: {
    start:{q:"Where are you right now?",opts:[
      {t:"Just starting my day",go:"day"},
      {t:"Chasing new clients / business",go:"win"},
      {t:"I've got a role to fill",go:"fill"},
      {t:"A deal is moving (interview / offer / started)",go:"close"},
      {t:"I need to get paid",a:"roland-miga-invoice-collection"},
      {t:"Marketing — content or video",go:"grow"},
      {t:"A workshop / diagnostic question",a:"auto-diagnostics-codiag"},
      {t:"I can't find a file I made",a:"roland-miga-find-asset"}]},
    day:{q:"What kind of start?",opts:[
      {t:"Normal working day",a:"roland-miga-daily-driver"},
      {t:"It's Monday / I want a forecast",a:"roland-miga-pipeline-review"}]},
    win:{q:"What's the play?",opts:[
      {t:"Cold outreach to a named garage",a:"roland-miga-bd-outreach"},
      {t:"My daily LinkedIn DMs",a:"roland-miga-linkedin-dm-engine"},
      {t:"A discovery / diagnostic call is booked",a:"roland-miga-diagnostic-call"},
      {t:"Sell a vacancy to a warm client",a:"client-sales-skill"}]},
    fill:{q:"At what point?",opts:[
      {t:"Brand new vacancy — need to source",a:"roland-miga-source-and-screen"},
      {t:"Screened someone — put them forward",a:"roland-miga-submission-profile"},
      {t:"Client wants it fast / on trial",a:"roland-miga-temp-contract"}]},
    close:{q:"What's happening with the deal?",opts:[
      {t:"Interview booked / offer on the table",a:"roland-miga-placement-closer"},
      {t:"Candidate has started",a:"roland-miga-retention-sequence"},
      {t:"I lost it / it fell through",a:"roland-miga-post-mortem"},
      {t:"Time to invoice",a:"roland-miga-invoice-collection"}]},
    grow:{q:"What do you need?",opts:[
      {t:"A month of social posts",a:"roland-miga-content-engine"},
      {t:"A video idea or script",a:"roland-miga-video-engine"},
      {t:"Edit / caption a video I filmed",a:"roland-miga-video-edit"}]}
  },
  SYNONYMS: {
    "roland-miga-invoice-collection":"money cash fee paid payment chase overdue debt collect bill",
    "roland-miga-source-and-screen":"hire recruit candidate tech technician search find boolean vacancy job",
    "roland-miga-bd-outreach":"sales business development cold email prospect garage client win lead",
    "roland-miga-content-engine":"marketing social media posts carousel instagram linkedin",
    "roland-miga-placement-closer":"offer interview close deal accept start",
    "roland-miga-retention-sequence":"keep aftercare follow up check in testimonial guarantee",
    "auto-diagnostics-codiag":"car vehicle fault dtc fault code misfire engine workshop diagnose obd",
    "roland-miga-diagnostic-call":"discovery call meeting close client booked",
    "roland-miga-daily-driver":"morning routine today sweep tasks todo",
    "roland-miga-pipeline-review":"forecast revenue funnel deals weekly monday"
  }
};
