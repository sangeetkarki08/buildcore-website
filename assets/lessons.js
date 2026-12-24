/* ================================================================
   BuildCore video course, series 2 (2026-11): 21 lessons of 10 minutes or more.
   One company (Himal Builders Pvt. Ltd.) and one project (HBR, Hetauda - Bhimphedi road)
   from creating the company to a locked month end, with real demo data.
   video: points to the mp4 in the "Buildcore Tutorial" folder of this site. Optionally upload
   each video to YouTube and paste its link here (e.g. "https://youtu.be/XXXXXXXXXXX").
   web: what is different or newer in the web version (2.61, December 2026).
   Lessons W1-W10 are written lessons for the web version; add a video: link when one is recorded.
   ================================================================ */
window.BC_COURSE = [
 { ch:"Web version: start here", lessons:[
  { id:"W1", title:"Sign in to the web version", dur:"4 min read", thumb:"home_company", video:"",
    about:"The two sign-in steps, setting up a new company, and what to do when you cannot get in.",
    steps:["Open the BuildCore web address in Chrome, Edge, Safari or Firefox. There is nothing to install.", "<b>Company sign-in:</b> type the company ID and company password your administrator gave you.", "<b>Your sign-in:</b> type your own username and password. If two-step sign-in is on, type the 6-digit code from your authenticator app.", "You land where your work is: a Project Workspace for one site, or the Company Workspace for head office jobs.", "First time only: open the menu under your name › <b>Password recovery code</b>, and keep the code safe.", "Forgot the password? Click <b>Forgot password?</b> and use your recovery code, or a reset code from your administrator. You can also send your administrator a request from the same page.", "New company? Click <b>Set up a new company</b>. It needs the company key from your BuildCore supplier, and you choose a company ID and company password. The company opens once its subscription is activated."]},
  { id:"W2", title:"BuildCore on your phone, tablet and any desktop", dur:"4 min read", thumb:"phone", video:"",
    about:"The simple phone view, the bottom bar, and how to bring every button back.",
    steps:["Open the same web address on the phone and sign in as usual.", "Use the bottom bar: <b>Home, Site, + New, Approvals, Menu</b>.", "The Menu opens as a drawer. It also holds dates, dark screen, refresh, help and sign out.", "A table wider than the screen slides sideways inside its own box.", "Import, export, columns and print are hidden on the phone. Choose <b>Full view</b> in the menu to bring every button back, and <b>Simple view</b> to return.", "On a laptop or a wide monitor the screens use the whole window by themselves."]},
  { id:"W3", title:"Two-step sign-in with an authenticator app", dur:"3 min read", thumb:"users", video:"",
    about:"Protect a sign-in with a 6-digit code from Google Authenticator or Microsoft Authenticator.",
    steps:["Install Google Authenticator or Microsoft Authenticator on your phone.", "In BuildCore open the menu under your name › <b>Two-step sign-in (Authenticator)</b>.", "Scan the QR code with the app and type the 6-digit code to confirm.", "From now on type the code after your password. Codes change every 30 seconds.", "Administrators: Administration › Users shows who has it, can require it for everyone, and can reset it for a lost phone.", "Five wrong codes lock the username, the same as five wrong passwords."]},
  { id:"W4", title:"Jobs, six rights and approval levels", dur:"5 min read", thumb:"acc_team", video:"",
    about:"Give each person the right job, extra jobs and project, and decide who approves what.",
    steps:["Administration › Users › <b>New person</b>: name, username, password and the main job.", "Choose where the person works: head office or chosen projects.", "Add <b>Additional jobs</b> when one person does two. The main job still decides the home screen and the projects.", "Administration › Jobs & permissions: tick <b>View, Create, Edit, Submit, Approve, Delete</b> for each area. New job can start from an existing one.", "Administration › <b>Approval process</b>: for each kind of document set up to six levels, and the job that approves at each. For purchase orders, also set the amount from which a level applies.", "One person cannot approve two levels of the same document. It counts as approved only at the last level.", "The Company Workspace opens for the administrator, director, company accountant, finance manager, procurement officer and equipment manager. Every other job works in its projects."]},
  { id:"W5", title:"Your own DPR format, and approving from the dashboard", dur:"5 min read", thumb:"dpr", video:"",
    about:"Choose what a project's daily report shows, then approve it without leaving the dashboard.",
    steps:["Open Daily progress (DPR) › <b>DPR format</b> in the project.", "Show, hide, reorder and rename sections. Report details and Work done always show.", "Choose the columns of the Work, Manpower and Equipment tables.", "Choose the materials for the material summary: opening, received, issued and closing stock for the day.", "The form and the printed DPR both follow the format. Hiding a section never deletes what was entered.", "Approvers: open any dashboard. <b>Waiting for your approval</b> is at the top, with Approve, Reject and Open. DPRs also have Return."]},
  { id:"W6", title:"Site entries from the phone", dur:"4 min read", thumb:"old_sitemode", video:"",
    about:"Today's DPR, goods received, issues, machine hours and photos from the site.",
    steps:["Tap <b>Site</b> in the bottom bar, or + New › Phone entry page.", "<b>Today's DPR</b> is copied from the last one. Type only today's quantities. It is saved as a draft for the engineer to check and submit.", "<b>Goods received:</b> challan, vehicle and weighbridge ticket numbers, and a photo of the challan. Post it, or leave a draft for the storekeeper.", "<b>Material issue, machine hours, petty cash slip and attendance</b> each have their own big button.", "<b>Site issue:</b> add a photo and the phone's location.", "The phone needs a signal to save. Entries are not stored offline to be sent later."]},
  { id:"W7", title:"The client portal", dur:"5 min read", thumb:"old_dpr_register", video:"",
    about:"Let the employer or their engineer follow the project, sign off DPRs and answer RFIs.",
    steps:["Administration › Users › New person. Job: <b>Client (project employer)</b>. Tick only their project.", "Give them the company ID, company password, their username and password, and the address ending in <b>/client</b>.", "The client sees approved DPRs, tests and NCRs, letters addressed to them, and progress. They never see rates, costs, accounts, stock or other projects.", "The client can approve a DPR or return it with comments, approve or reject RFIs and submittals, and acknowledge minutes.", "Read every answer in <b>Work › Client sign-offs</b>. It is also added to the item's comments.", "The client's answer never changes your own approval, postings or status."]},
  { id:"W8", title:"Item types, assets and tools", dur:"4 min read", thumb:"stock", video:"",
    about:"Know what kind of item each material is, and who holds every tool.",
    steps:["Each material has a type: Construction material, Consumable, Spare parts, Tools or Asset. Add your own with <b>＋ Create new…</b>.", "Leave the material code blank and BuildCore makes one from the name.", "Filter stock, requisitions, receipts, issues and purchase lists by type, code or name.", "Post a goods receipt with an Asset line: each piece is added to <b>Assets › Asset register</b>.", "Give out a tool with an Issue to the person. Take it back with a Return by the same person.", "<b>Store & inventory › Tools & assets tracking</b> shows tools in the store, out with people, and for how many days."]},
  { id:"W9", title:"Vouchers, bills and payments on the web", dur:"6 min read", thumb:"tl_payment", video:"",
    about:"What accountants will find different from the videos.",
    steps:["Accounts › Vouchers › New voucher: choose a ledger, a party or a machine in one box per line. Debit one party and credit another to move an amount between them.", "Choosing a VAT ledger works out the VAT from the main amount until you type your own figure.", "Purchase bill: type the supplier's bill number. It cannot be saved without one.", "Payment request: choose where the money comes from: a bank account, cash or another party. <b>Pay now</b> starts from that choice.", "Pay › <b>Pay through another party</b> settles the bill with a journal instead of cash or bank. Cancel payment reverses it.", "Accounts › Party statement: click a line to open its voucher. The detailed view shows the materials under each bill and the bank, cheque and TDS under each payment.", "Entered by mistake? An accounts approver opens the voucher and presses <b>Delete (Alt+D)</b> with a reason. It is refused in a locked period or when something depends on it. The Edit Log keeps a copy."]},
  { id:"W10", title:"Backups, and moving from desktop to web", dur:"5 min read", thumb:"backup", video:"",
    about:"Keep your own copy, and bring a desktop company across with its numbers unchanged.",
    steps:["Administration › Backup & restore › <b>Save a backup</b> keeps a copy online.", "<b>Download a backup now</b> saves a file on your computer. It also opens in BuildCore desktop.", "The web version makes no automatic daily backup. Set a fixed day each week to download one.", "To move from desktop: download a backup on the desktop, then Restore it on the web. It <b>replaces</b> the data of the company you are in.", "Then use <b>Attachments from BuildCore desktop</b> on the same page to bring the photos and documents.", "Records, document numbers and links stay the same. People set up two-step sign-in again after a restore."]}
 ]},
 { ch:"Day one: the company", lessons:[
  { id:"01", title:"Day one: install, create the company and find your way", dur:"10 min", thumb:"v2_01", video:"Buildcore%20Tutorial/01-day-one.mp4",
    web:"Nothing to install or activate. Open the web address, sign in to your company (company ID and company password), then with your own username. See lesson W1.",
    about:"Install and update, activation, create the company and administrator, modules screen, workspaces, menus, search and dates, company settings.",
    steps:["Install and update.", "Activation.", "Create the company and administrator.", "Modules screen.", "Workspaces.", "Menus.", "Search and dates.", "Company settings."]},
  { id:"02", title:"Accounts foundation", dur:"11 min", thumb:"v2_02", video:"Buildcore%20Tutorial/02-accounts-foundation.mp4",
    web:"New account has two lists, Group and Sub group. Codes for ledgers, groups and parties may be left blank; the next free code is given.",
    about:"Chart of accounts with bank and cash accounts, fiscal year and periods, opening balances, TDS rates, control settings and the Tally-style Gateway.",
    steps:["Chart of accounts with bank and cash accounts.", "Fiscal year and periods.", "Opening balances.", "TDS rates.", "Control settings and the Tally-style Gateway."]},
  { id:"03", title:"Master lists", dur:"11 min", thumb:"v2_03", video:"Buildcore%20Tutorial/03-master-lists.mp4",
    web:"Material and machine codes may be left blank (Cement becomes CEM01). Choose the category from a list; each item also has a type: Construction material, Consumable, Spare parts, Tools or Asset.",
    about:"Vendors, clients and subcontractors, materials, stores and locations, labour trades, staff, cost codes, extra fields and daily check lists.",
    steps:["Vendors.", "Clients and subcontractors.", "Materials.", "Stores and locations.", "Labour trades.", "Staff.", "Cost codes.", "Extra fields and daily check lists."]}
 ]},
 { ch:"Setting up the project", lessons:[
  { id:"04", title:"Creating the project and its contract", dur:"13 min", thumb:"v2_04", video:"Buildcore%20Tutorial/04-project-and-contract.mp4",
    web:"Inside a Project Workspace every screen shows that project only, for every job. If your client will use the client portal, the project's Client must have the same name as the party on your letters.",
    about:"The road project with its contract value and dates, labour trades and staff, payment terms, contract time, the client contract, bonds and insurance, the project directory, letters, the document library and drawings.",
    steps:["The road project with its contract value and dates.", "Labour trades and staff.", "Payment terms.", "Contract time.", "The client contract.", "Bonds and insurance.", "The project directory.", "Letters."]},
  { id:"05", title:"People, jobs and project teams", dur:"11 min", thumb:"v2_05", video:"Buildcore%20Tutorial/05-people-and-access.mp4",
    web:"Each job has six rights: View, Create, Edit, Submit, Approve, Delete. A person can have additional jobs, approvals can have up to six levels, and two-step sign-in can be required. See lessons W3 and W4.",
    about:"Users with a job and where they work, jobs and permissions, project teams, what a site engineer sees, recovery codes and resetting a forgotten password.",
    steps:["Users with a job and where they work.", "Jobs and permissions.", "Project teams.", "What a site engineer sees.", "Recovery codes and resetting a forgotten password."]},
  { id:"06", title:"BOQ by location and rate analysis", dur:"11 min", thumb:"v2_06", video:"Buildcore%20Tutorial/06-boq-and-rate-analysis.mp4",
    about:"Import the priced BOQ with its locations, short codes, the summary by item, the resource pool, rate books, the DoR norms library and a rate analysis for each important item.",
    steps:["Import the priced BOQ with its locations.", "Short codes.", "The summary by item.", "The resource pool.", "Rate books.", "The DoR norms library and a rate analysis for each important item."]},
  { id:"07", title:"Control budget and schedule", dur:"11 min", thumb:"v2_07", video:"Buildcore%20Tutorial/07-control-budget-and-schedule.mp4",
    web:"Newer than the video: import a programme from MS Project or Primavera P6, make activities from the BOQ, the Programme check, and Control budget › Make the budget.",
    about:"Cost codes and indirect heads, the control budget from the rate analysis, approval, the execution plan, WBS and activities linked to the BOQ, calendars, the critical path, the baseline and the S-curve.",
    steps:["Cost codes and indirect heads.", "The control budget from the rate analysis.", "Approval.", "The execution plan.", "WBS and activities linked to the BOQ.", "Calendars.", "The critical path.", "The baseline and the S-curve."]},
  { id:"08", title:"Machines: register, loans and rates", dur:"11 min", thumb:"v2_08", video:"Buildcore%20Tutorial/08-machines-register-loans-rates.mp4",
    web:"Newer than the video: the Machine page (cost, earning and papers of one machine) and the Machine & manpower plan by week.",
    about:"The equipment register for owned and hired machines, import from Excel, rate cards and cost per hour, machine loans and EMI, deployment to the project, hire agreements, rental deductions and maintenance plans.",
    steps:["The equipment register for owned and hired machines.", "Import from Excel.", "Rate cards and cost per hour.", "Machine loans and EMI.", "Deployment to the project.", "Hire agreements.", "Rental deductions and maintenance plans."]}
 ]},
 { ch:"Every day on site", lessons:[
  { id:"09", title:"The daily progress report", dur:"11 min", thumb:"v2_09", video:"Buildcore%20Tutorial/09-the-daily-progress-report.mp4",
    web:"There is one DPR form, and each project chooses its own sections, order, headings and columns in DPR format. On a phone, today's DPR starts from the last one. See lessons W5 and W6.",
    about:"The Today screen and site mode, then a full daily progress report: work done by chainage, manpower, machines with meter readings, problems, project sections, next-day plan; submit, check and approve, and what an approved DPR updates.",
    steps:["The Today screen and site mode, then a full daily progress report.", "Work done by chainage, manpower, machines with meter readings, problems, project sections, next-day plan.", "Submit, check and approve, and what an approved DPR updates."]},
  { id:"10", title:"After the DPR: acceptance, issues and delays", dur:"11 min", thumb:"v2_10", video:"Buildcore%20Tutorial/10-after-the-dpr.mp4",
    web:"Clients can sign off approved DPRs in the client portal; their answers are in Work › Client sign-offs. See lesson W7.",
    about:"The QS accepts the reported quantities, the issue register, DPR reports, delays by responsibility, delay events, notices and time-bar clocks, and the delay analysis for an extension of time.",
    steps:["The QS accepts the reported quantities.", "The issue register.", "DPR reports.", "Delays by responsibility.", "Delay events.", "Notices and time-bar clocks.", "The delay analysis for an extension of time."]},
  { id:"11", title:"Quality, safety and site records", dur:"10 min", thumb:"v2_11", video:"Buildcore%20Tutorial/11-quality-safety-site-records.mp4",
    web:"RFIs, submittals and minutes registered with the project's client as the party can be answered by the client in the portal.",
    about:"Tests and NCRs, inspection check lists, issues and snags, the drawing register and revisions, RFIs, site meetings with actions, tasks, workers and safety, the quality dashboard and the client progress report.",
    steps:["Tests and NCRs.", "Inspection check lists.", "Issues and snags.", "The drawing register and revisions.", "RFIs.", "Site meetings with actions.", "Tasks.", "Workers and safety."]}
 ]},
 { ch:"Materials", lessons:[
  { id:"12", title:"Buying: request, quotation, order", dur:"10 min", thumb:"v2_12", video:"Buildcore%20Tutorial/12-buying-request-quotation-order.mp4",
    web:"Storekeepers can raise purchase requests too. Approval levels can depend on the purchase order amount. New: Rate contracts fill an agreed rate on POs and receipts.",
    about:"A purchase request with past prices, approval, the comparative statement of three quotations, the purchase order and its approval, pending deliveries, vendor performance and price history.",
    steps:["A purchase request with past prices.", "Approval.", "The comparative statement of three quotations.", "The purchase order and its approval.", "Pending deliveries.", "Vendor performance and price history."]},
  { id:"13", title:"The store", dur:"10 min", thumb:"v2_13", video:"Buildcore%20Tutorial/13-the-store.mp4",
    web:"Filter lists by type, code or name. Assets received go to the Asset register by themselves, and Tools & assets tracking shows who holds each tool. See lesson W8.",
    about:"Stock on hand, goods received against a purchase order with rejections, requisition and issue charged to BOQ items and machines, returns, a transfer to the central store, the stock count, the stock card, material reconciliation and the shortage forecast.",
    steps:["Stock on hand.", "Goods received against a purchase order with rejections.", "Requisition and issue charged to BOQ items and machines.", "Returns.", "A transfer to the central store.", "The stock count.", "The stock card.", "Material reconciliation and the shortage forecast."]},
  { id:"14", title:"Bills, three-way match and paying vendors", dur:"11 min", thumb:"v2_14", video:"Buildcore%20Tutorial/14-bills-match-paying-vendors.mp4",
    web:"The supplier's bill number is compulsory. VAT fills in by itself. A bill can also be paid through another party's account. See lesson W9.",
    about:"The vendor's VAT bill entered as printed and matched to what the store received, a bill printed with a different item linked with a reason, a purchase without a VAT bill, bill versus actual, match settings, paying a vendor bill-wise and the payables ageing.",
    steps:["The vendor's VAT bill entered as printed and matched to what the store received.", "A bill printed with a different item linked with a reason.", "A purchase without a VAT bill.", "Bill versus actual.", "Match settings.", "Paying a vendor bill-wise and the payables ageing."]}
 ]},
 { ch:"Contract and money in", lessons:[
  { id:"15", title:"Subcontractors, wages and petty cash", dur:"10 min", thumb:"v2_15", video:"Buildcore%20Tutorial/15-subcontractors-wages-petty-cash.mp4",
    web:"Newer than the video: Payroll with payslips, Site attendance, and Subcontract & billing control (billed against certified).",
    about:"Subcontract work orders, material issued to a subcontractor and recovered, a running bill with retention, VAT and machine recovery approved and posted, own gangs' wage sheet from the DPRs, staff salaries, and a site petty cash imprest with slips, bills attached and replenishment.",
    steps:["Subcontract work orders.", "Material issued to a subcontractor and recovered.", "A running bill with retention.", "VAT and machine recovery approved and posted.", "Own gangs' wage sheet from the DPRs.", "Staff salaries.", "A site petty cash imprest with slips.", "Bills attached and replenishment."]},
  { id:"16", title:"Billing the client", dur:"10 min", thumb:"v2_16", video:"Buildcore%20Tutorial/16-billing-the-client.mp4",
    web:"Newer than the video: Prepare IPC makes the draft from verified measurements, with retention, VAT, TDS and advance recovery from the project terms.",
    about:"Joint measurement from the approved DPRs, the interim payment certificate with retention, TDS, advance recovery and VAT, consultant certification with cuts, receiving the Department's payment, the next IPC, variations and the receivables ageing.",
    steps:["Joint measurement from the approved DPRs.", "The interim payment certificate with retention.", "TDS.", "Advance recovery and VAT.", "Consultant certification with cuts.", "Receiving the Department's payment.", "The next IPC.", "Variations and the receivables ageing."]}
 ]},
 { ch:"Machines and accounts", lessons:[
  { id:"17", title:"Machines at month end", dur:"15 min", thumb:"v2_17", video:"Buildcore%20Tutorial/17-machines-at-month-end.mp4",
    web:"Newer than the video: the Machine page, breakdown hours without a work order, and one screen for posting depreciation.",
    about:"The monthly logsheet per machine per Nepali month, filled from approved DPRs, with daily checks, servicing, oil and notes; submit and approve by a second person; a breakdown work order with spares from the store; repairs history, performance, fuel against norm, depreciation, internal hire, hire bills with minimum guarantee, and whether each machine pays for itself.",
    steps:["The monthly logsheet per machine per Nepali month, filled from approved DPRs, with daily checks, servicing, oil and notes.", "Submit and approve by a second person.", "A breakdown work order with spares from the store.", "Repairs history, performance, fuel against norm, depreciation, internal hire, hire bills with minimum guarantee, and whether each machine pays for itself."]},
  { id:"18", title:"Accounts every day", dur:"12 min", thumb:"v2_18", video:"Buildcore%20Tutorial/18-accounts-every-day.mp4",
    web:"New voucher has one Account / party / machine box per line. English dates are typed dd/mm/yyyy. A voucher entered by mistake can be deleted by an accounts approver with a reason (Alt+D). See lesson W9.",
    about:"The accountant's day: the posting queue, Tally-style vouchers from the Gateway (contra, payment, receipt, journal) with cost centres, the day book, ledgers and party statements, importing the bank statement and reconciling, VAT books, the TDS register and its deposit, and the loan register.",
    steps:["The accountant's day: the posting queue.", "Tally-style vouchers from the Gateway (contra.", "Payment.", "Receipt.", "Journal) with cost centres.", "The day book.", "Ledgers and party statements.", "Importing the bank statement and reconciling."]}
 ]},
 { ch:"Control", lessons:[
  { id:"19", title:"Cash: payment requests and the 13-week forecast", dur:"10 min", thumb:"v2_19", video:"Buildcore%20Tutorial/19-cash-payment-requests-forecast.mp4",
    web:"Every payment request must say where the money comes from: bank, cash or another party. It shows at every approval step.",
    about:"Who may pay what and when: payment requests from site through documents, accounts, cash review, approval and payment; the payment plan against the bank balance with a reserve; the 12-month cash budget; the 13-week forecast with hand items, restricted funds and late-receipt scenarios; the funding gap, actions and financing options; budget against actual.",
    steps:["Who may pay what and when.", "Payment requests from site through documents, accounts, cash review, approval and payment.", "The payment plan against the bank balance with a reserve.", "The 12-month cash budget.", "The 13-week forecast with hand items, restricted funds and late-receipt scenarios.", "The funding gap, actions and financing options.", "Budget against actual."]},
  { id:"20", title:"Month end: project close, CVR and the books", dur:"16 min", thumb:"v2_20", video:"Buildcore%20Tutorial/20-month-end-close-cvr.mp4",
    web:"Newer than the video: Cost not yet in the books, Complete forecast, Monthly review pack and the Year-end checklist.",
    about:"Closing Ashoj for the project: site cut-off, quantities done to date by the QS, accruals, the twelve integrity checks and fixing a failure, three signatures and the director's lock; the CVR item by item, cost to complete and forecast profit; NFRS 15 contract asset; then the company books: accruals register, all-project CVR, close board, trial balance, profit and loss, balance sheet, integrity checks and locking the accounting period.",
    steps:["Closing Ashoj for the project.", "Site cut-off, quantities done to date by the QS, accruals, the twelve integrity checks and fixing a failure, three signatures and the director's lock.", "The CVR item by item, cost to complete and forecast profit.", "NFRS 15 contract asset.", "Then the company books.", "Accruals register, all-project CVR, close board, trial balance, profit and loss, balance sheet, integrity checks and locking the accounting period."]},
  { id:"21", title:"Dashboard, reports and keeping data safe", dur:"11 min", thumb:"v2_21", video:"Buildcore%20Tutorial/21-dashboard-reports-backups.mp4",
    web:"Every dashboard starts with Waiting for your approval. The web makes no automatic daily backup: save or download one regularly. See lesson W10.",
    about:"How the owner and managers see everything at once: the company dashboard with This month and Needs attention, the command centre and financial command centre, company health and the project league, the action centre, the project control room; the report generator with ready-made and saved reports; and keeping the data safe with backups, team and devices, site packs and remote access.",
    steps:["How the owner and managers see everything at once.", "The company dashboard with This month and Needs attention, the command centre and financial command centre, company health and the project league, the action centre, the project control room.", "The report generator with ready-made and saved reports.", "And keeping the data safe with backups, team and devices, site packs and remote access."]}
 ]}
];
