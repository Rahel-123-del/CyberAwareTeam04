// Technology Usage

new Chart(document.getElementById('usageChart'),{
type:'doughnut',
data:{
labels:["Daily","Occasionally","3 Times/Week","Rarely"],
datasets:[{
data:[23,2,2,1],
backgroundColor:[
'#00E5FF',
'#00C2FF',
'#5468FF',
'#FF9800'
]
}]
}
});


// Confidence Level

new Chart(document.getElementById('confidenceChart'),{
type:'bar',
data:{
labels:[
'Very Confident',
'Somewhat Confident',
'Need Training'
],
datasets:[{
data:[5,18,5],
backgroundColor:[
'#22C55E',
'#00E5FF',
'#EF4444'
]
}]
},
options:{
plugins:{
legend:{
display:false
}
}
}
});


// Incidents

new Chart(document.getElementById('incidentChart'),{
type:'pie',
data:{
labels:[
'No Incident',
'Phishing',
'Financial Fraud',
'Data Loss',
'Account Hacking'
],
datasets:[{
data:[18,6,2,2,1],
backgroundColor:[
'#00E5FF',
'#F43F5E',
'#EAB308',
'#8B5CF6',
'#22C55E'
]
}]
}
});


// Concerns

new Chart(document.getElementById('concernChart'),{
type:'bar',
data:{
labels:[
'Data Privacy',
'AI Misuse',
'Phishing',
'Account Hacking',
'Network Security',
'Cyberbullying'
],
datasets:[{
data:[18,17,16,14,11,9],
backgroundColor:'#00E5FF'
}]
},
options:{
indexAxis:'y',
plugins:{
legend:{
display:false
}
}
}
});


// Support Services

new Chart(document.getElementById('supportChart'),{
type:'radar',
data:{
labels:[
'Hands-on Training',
'Workshops',
'Awareness Sessions',
'Cyber Audits',
'Policies',
'Certification'
],
datasets:[{
data:[18,17,15,10,11,12],
backgroundColor:'rgba(0,229,255,0.2)',
borderColor:'#00E5FF',
pointBackgroundColor:'#00E5FF'
}]
}
});