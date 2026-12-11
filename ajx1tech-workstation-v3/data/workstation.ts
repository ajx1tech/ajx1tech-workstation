export const evidence = [
 {id:'participation',title:'Competition participation',type:'Competition',description:'Original participation records and competition documents.',url:'https://drive.google.com/drive/folders/1XhoFC5M-4smcap8OG4B3fmlhMtdfulOd'},
 {id:'excellence',title:'Achievement / excellence',type:'Achievement',description:'Awards, finalist qualifications and excellence records.',url:'https://drive.google.com/drive/folders/1L1tjqQShkbwS1I3wZWruZop1yTN073NG'},
 {id:'certificates',title:'Course & completion certificates',type:'Training',description:'Course completion and training credentials.',url:'https://drive.google.com/drive/folders/1NXH8RfPNulZLe6eimLBHHYpwtz9lYzaU'},
];
export const desktops = [
 {slug:'research',number:'01',title:'Research',description:'LLM pipelines, multi-agent systems and applied experiments.',projects:['frontieratlas','councilai','equidex'],groups:['AI and LLM engineering','Backend and data']},
 {slug:'development',number:'02',title:'Development',description:'Software architecture, cloud deployments and engineering tooling.',projects:['forge-agent','councilai','equidex','navismart','arbitr'],groups:['Full-stack and cloud','Backend and data']},
 {slug:'security',number:'03',title:'Cybersecurity',description:'Security engineering, threat analysis and blockchain forensics.',projects:['bypeel','arbitr','forge-agent'],groups:['Security']},
 {slug:'quant',number:'04',title:'Quantitative',description:'Alpha research, backtesting and quantitative experimentation.',projects:[],groups:['Quant and blockchain']},
];
export const flows:Record<string,{label:string;detail:string}[]>={
 frontieratlas:[{label:'Source ingestion',detail:'Async collection from multiple AI ecosystem sources.'},{label:'Extraction',detail:'Gemini → Groq → rule-based fallback, with bounded input.'},{label:'Entity resolution',detail:'Alias matching, fuzzy matching and canonical mapping.'},{label:'Validation & output',detail:'Pydantic grounding and URL checks; SQLite freshness ledger.'}],
 'forge-agent':[{label:'VS Code request',detail:'Developer request and workspace context.'},{label:'Context + MCP',detail:'Token-budgeted BM25 context and MCP tool server.'},{label:'Model orchestration',detail:'Gemini / Groq failover and cancellation.'},{label:'Diff review',detail:'Per-hunk approval before changes are written.'}],
 councilai:[{label:'Scenario',detail:'Decision scenario supplied to agents.'},{label:'Parallel agents',detail:'Independent analyses and adversarial debate.'},{label:'Auditor',detail:'Cross-provider review of the result.'},{label:'Decision brief',detail:'SHA-256 stamped approvals and replay mode.'}],
 equidex:[{label:'Hiring outputs',detail:'Hiring-algorithm outputs supplied for evaluation.'},{label:'Audit middleware',detail:'Evaluation with API quota and latency handling.'},{label:'Gemini',detail:'Bias evaluation using Gemini.'},{label:'Audit output',detail:'Containerized service on Google Cloud Run.'}],
 arbitr:[{label:'Escrow',detail:'WUSD locked in a Weilchain smart contract.'},{label:'Dispute',detail:'Party raises a dispute and submits evidence.'},{label:'Icarus agent',detail:'AI analyzes evidence and recommends resolution.'},{label:'Settlement',detail:'Resolution settled on-chain as described in the project record.'}],
 bypeel:[{label:'Data inputs',detail:'P2P network metadata and Bitcoin transaction data.'},{label:'Correlation',detail:'FastAPI / NetworkX graph pipelines.'},{label:'Anomaly detection',detail:'Isolation Forest analysis.'},{label:'Risk output',detail:'Explainable risk scoring.'}],
};
