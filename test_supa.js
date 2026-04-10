const fs = require('fs');
const https = require('https');
const envParams = fs.readFileSync('D:/AI/Theeb-Project/dist/.env', 'utf8');
const key = envParams.match(/SUPABASE_ANON_KEY=([^\r\n]+)/)[1].replace(/["']/g, '');
const url = envParams.match(/SUPABASE_URL=([^\r\n]+)/)[1].replace(/["']/g, '');

const options = { headers: { 'apikey': key, 'Authorization': 'Bearer ' + key } };

global.window = {}; global.document = { addEventListener: ()=>{} };
eval(fs.readFileSync('D:/AI/Theeb-Project/dist/app.js', 'utf8').replace(/window\.onload/g, "ignore"));

Promise.all([
    new Promise(r => https.get(url + '/rest/v1/payments?select=*', options, res => { let d=''; res.on('data', c=>d+=c); res.on('end', ()=>r(JSON.parse(d))); })),
    new Promise(r => https.get(url + '/rest/v1/expenses?select=*', options, res => { let d=''; res.on('data', c=>d+=c); res.on('end', ()=>r(JSON.parse(d))); }))
]).then(([payments, expenses]) => {
    DATA.payments = payments;
    DATA.expenses = expenses;
    
    var lastMonthRange = parseDateRangeFilter(buildDateRangeFromPreset('lastmonth'));
    var prevMetrics = computeBudgetMetrics(lastMonthRange);
    
    var currentMonthRange = parseDateRangeFilter(buildDateRangeFromPreset('month'));
    var curMetrics = computeBudgetMetrics(currentMonthRange);
    
    console.log('--- LAST MONTH ---');
    console.log('Range:', lastMonthRange);
    console.log('Income:', prevMetrics.totalIncomePayments, 'Expenses:', prevMetrics.totalExpenses, 'Net:', prevMetrics.netCash);
    
    console.log('--- CURRENT MONTH ---');
    console.log('Range:', currentMonthRange);
    console.log('Income:', curMetrics.totalIncomePayments, 'Expenses:', curMetrics.totalExpenses, 'Net:', curMetrics.netCash);
});
