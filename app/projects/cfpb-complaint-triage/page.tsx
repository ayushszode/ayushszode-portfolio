import Link from "next/link";

const github = "https://github.com/ayushszode/cfpb-complaint-triage";
const dashboard = "/cfpb-dashboard/index.html?theme=dark";
const app = "https://cmjlpstakoskkgsxoegw2q.streamlit.app";
const preview = "/images/cfpb-dashboard.png";
const appShot = "/images/cfpb-app-review-queue.png";

const kpis = [
  { label: "Complaints with text", value: "702,905", note: "Of 1,933,027 in two CFPB exports, Nov 2022 to Mar 2024" },
  { label: "Analysed", value: "50,000", note: "Split by date: 35,000 train, 7,500 validation, 7,500 test" },
  { label: "Same flag rate", value: "78.9%", note: "High-risk caught, against 70.5% for a keyword rule" },
  { label: "Top 5% by score", value: "19.5%", note: "Truly high risk, against 2.5% reading at random (7.7 times better)" },
  { label: "To catch 90%", value: "46%", note: "Of all complaints must be flagged, so it works as a ranking aid" },
];

const sections = [
  { title: "Business problem", body: "Banks, lenders and regulators receive large numbers of consumer complaints. Complaints about fraud, identity theft or unauthorised activity need a person sooner than a question about a fee. This project asks how far the text of a complaint alone can rank them, so a reviewer reads the riskiest first. It is a triage aid for a person to check, not a decision-maker." },
  { title: "Data", body: "The public CFPB Consumer Complaint Database (US). The main download has no complaint text, so I used the Narratives Archive exports for November 2022 to March 2024: 1,933,027 complaints, of which 702,905 have a narrative. I took a random sample of 50,000 with at least 50 characters of text, then split it by date so the model is always tested on complaints newer than the ones it learned from." },
  { title: "Labels, and a mistake caught early", body: "High risk means fraud, scam, identity theft or unauthorised activity, taken from the Issue and Sub-issue the person picked on the form (3.0% of the sample). My first version of the rule put credit-report mix-ups (‘information belongs to someone else’) in the high group, which made up 84% of it. I found this by checking the labels before training, and fixed it. I also found and fixed a date bug that would have broken training, and a mismatch between the scored file and the metrics file." },
  { title: "Model and honest test", body: "A keyword rule is the baseline. The model is TF-IDF word features with logistic regression, reading the text only. The flag cut-off was chosen on validation data and applied unchanged to the test set (2 Feb to 31 Mar 2024). When both flag the same share of complaints (29.7%), the model catches 78.9% of the high-risk ones against 70.5% for the keyword rule (150 against 134 of 190). As a review queue, the top 2%, 5% and 10% by score are 26.7%, 19.5% and 12.8% truly high risk, which is 10.5, 7.7 and 5.1 times better than reading at random. Tuning the model strength on validation data made no real difference." },
  { title: "What it cannot do", body: "To catch 90% of high-risk complaints it has to flag 46% of all complaints, and only 5% of those flags are right, so it should be used as a ranked review queue, not a yes or no. Part of the reason is the label: it is the category the person clicked, and many write ‘I am a victim of identity theft’ but file under ‘Incorrect information on your report’. On the test set, 34% of the false alarms mention fraud or identity-theft words, against 10.5% of the complaints the model did not flag. About two thirds of false alarms do not, so the model also makes real errors. I did not hand-label complaints, so I cannot say how much of the gap each reason explains." },
  { title: "Delivery", body: "A single-page results dashboard (light and dark mode, hover details, table view), a live Streamlit app on Streamlit Community Cloud that shows a review priority instead of a yes or no (screenshot below; it can take a few seconds to wake up if nobody has used it for a while), trained models in the repository, and 18 automated tests. The live app uses the saved models and the 1,000 highest-scoring test complaints, so it demonstrates the ranking and is not a tool for real complaints. A Power BI version (the guide is in the repository) is not set up yet." },
];

export default function CfpbComplaintTriagePage(){return <main className="case"><div className="wrap">
  <Link className="back" href="/#projects">← Back to projects</Link>
  <p className="kicker">NLP · FINTECH & COMPLIANCE · NEW</p>
  <h1>Complaint Triage: NLP on Consumer Financial Complaints</h1>
  <p className="caseLead">A text model that ranks public consumer complaints so a person can review fraud and identity-theft cases first, tested on newer complaints than it learned from, with its limits written down next to its results.</p>
  <div className="tags"><span>Python</span><span>pandas</span><span>scikit-learn</span><span>TF-IDF</span><span>Logistic Regression</span><span>NLP</span><span>Streamlit</span><span>pytest</span></div>
  <div className="actions"><a className="btn" href={app} target="_blank">Try the live app ↗</a><a className="btn ghost" href={dashboard} target="_blank">Open results dashboard ↗</a><a className="btn ghost" href={github} target="_blank">View GitHub ↗</a></div>
  <a href={dashboard} target="_blank"><img className="casePreview" src={preview} alt="Results dashboard for the complaint triage project: headline numbers and review-queue charts"/></a>
  <img className="casePreview" src={appShot} alt="Review queue tab of the Streamlit app: the highest-scoring test complaints with their scores and true labels"/>
  <div className="caseKpis">{kpis.map(k=><article key={k.label}><span>{k.label}</span><b>{k.value}</b><small>{k.note}</small></article>)}</div>
  <div className="caseSections">{sections.map((s,i)=><article key={s.title}><b>{String(i+1).padStart(2,"0")}</b><div><h2>{s.title}</h2><p>{s.body}</p></div></article>)}</div>
  <div className="integrityNote"><b>Accuracy note</b><p>Every number on this page comes from the project&apos;s own result files. The data is US and public (the CFPB redacts personal details), so this shows a method, not a UK regulatory tool. The risk labels are my own rule applied to the categories people chose, so they are a proxy for urgency, not a finding.</p></div>
  <Link className="textLink" href="/#contact">Discuss this project →</Link>
</div></main>}
