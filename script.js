const TERMUX_IP = '192.168.1.129'; 
const TERMUX_URL = `http://${TERMUX_IP}:3000`;

const statusDot = document.getElementById('statusDot');
const statusMsg = document.getElementById('statusMsg');
const logs = document.getElementById('logs');
const balanceAmount = document.getElementById('balanceAmount');

// 1. Handshake logic
async function checkStatus() {
    try {
        const res = await fetch(`${TERMUX_URL}/ping`);
        if (res.ok) {
            statusDot.style.background = "#22c55e";
            statusMsg.innerText = "Termux: Connected";
        }
    } catch (e) {
        statusDot.style.background = "#ef4444";
        statusMsg.innerText = "Termux: Offline";
    }
}

function addLog(msg, color = "#94a3b8") {
    const line = document.createElement('div');
    line.style.color = color;
    line.innerHTML = `> ${new Date().toLocaleTimeString()}: ${msg}`;
    logs.prepend(line);
}

// 2. Execute Disbursement
document.getElementById('payoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const amount = document.getElementById('amount').value;
    const type = document.getElementById('rewardType').value;

    addLog(`Sending $${amount} to ${email}...`, "#38bdf8");

    try {
        const response = await fetch(`${TERMUX_URL}/api/payout`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, amount, type })
        });

        const data = await response.json();

        if (response.ok) {
            addLog(`SUCCESS: ${data.message}`, "#22c55e");
            // Update Balance
            let current = parseFloat(balanceAmount.innerText);
            balanceAmount.innerText = (current - parseFloat(amount)).toFixed(2);
        }
    } catch (err) {
        addLog("ERROR: Engine connection lost.", "#ef4444");
    }
});

setInterval(checkStatus, 3000);
