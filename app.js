document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expenseForm');
    const membersList = document.getElementById('membersList');
    const results = document.getElementById('results');
    const instructionsList = document.getElementById('instructionsList');

    // When number of members changes
    document.getElementById('numMembers').addEventListener('input', function () {
        const num = parseInt(this.value);
        membersList.innerHTML = '';

        for (let i = 0; i < num; i++) {
            membersList.innerHTML += `
                <div class="mt-2">
                    <label class="block text-gray-700 font-medium">Member ${i + 1}:</label>
                    <input type="text" id="member${i}" class="input-box" placeholder="Enter member name" required>
                </div>
            `;
        }
    });

    // On form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const numMembers = parseInt(document.getElementById('numMembers').value);
        const members = [];
        for (let i = 0; i < numMembers; i++) {
            const name = document.getElementById(`member${i}`).value.trim();
            if (name) members.push(name);
        }

        const birthdayPerson = document.getElementById('birthdayPerson').value.trim();
        if (!birthdayPerson) {
            alert('Please enter the birthday person’s name!');
            return;
        }

        if (!members.includes(birthdayPerson)) {
            alert('Birthday person must be one of the group members!');
            return;
        }

        // Collect expenses via prompt
        const expenses = {};
        for (let i = 0; i < members.length; i++) {
            const amount = parseFloat(prompt(`💸 Enter amount spent by ${members[i]}:`)) || 0;
            expenses[members[i]] = amount;
        }

        // Split Logic (same as backend)
        const totalAmount = Object.values(expenses).reduce((a, b) => a + b, 0);
        const numPeople = members.length;
        const amountPerPerson = totalAmount / (numPeople - 1); // excluding birthday person

        const balance = {};
        members.forEach(member => {
            if (member !== birthdayPerson) {
                balance[member] = amountPerPerson - (expenses[member] || 0);
            }
        });

        const payees = members.filter(m => m !== birthdayPerson && balance[m] < 0);
        const payers = members.filter(m => m !== birthdayPerson && balance[m] > 0);

        const instructions = [];

        payees.forEach(payee => {
            payers.forEach(payer => {
                if (balance[payer] > 0) {
                    const amount = Math.min(balance[payer], -balance[payee]);
                    if (amount > 0) {
                        instructions.push(`${payer} pays ₹${amount.toFixed(2)} to ${payee}`);
                        balance[payer] -= amount;
                        balance[payee] += amount;
                    }
                }
            });
        });

        // Display results
        results.classList.remove('hidden');
        instructionsList.innerHTML = '';

        if (instructions.length === 0) {
            instructionsList.innerHTML = `<p class="text-gray-600">All expenses are balanced. No one owes anything! 🎉</p>`;
        } else {
            instructions.forEach(line => {
                instructionsList.innerHTML += `<p>💰 ${line}</p>`;
            });
        }
    });
});
