// Simple calculator logic
(function () {
	const display = document.getElementById('display');
	const keys = document.querySelector('.keys');

	if (!display || !keys) return;

	let expr = '';

	function updateDisplay() {
		display.textContent = expr === '' ? '0' : expr;
	}

	function safeEval(s) {
		// Allow digits, operators, parentheses, dot and percent
		if (!/^[0-9+\-*/().%\s]+$/.test(s)) throw new Error('Invalid characters');

		// replace percent: e.g. 50% -> (50/100)
		const normalized = s.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

		// Evaluate using Function in a try/catch
		// This is local page code; keep validation above to restrict input
		// eslint-disable-next-line no-new-func
		return Function('return ' + normalized)();
	}

	keys.addEventListener('click', function (e) {
		const btn = e.target.closest('button');
		if (!btn) return;

		const action = btn.dataset.action;
		const value = btn.dataset.value;

		if (action === 'clear') {
			expr = '';
			updateDisplay();
			return;
		}

		if (action === 'delete') {
			expr = expr.slice(0, -1);
			updateDisplay();
			return;
		}

		if (action === 'calculate') {
			try {
				const result = safeEval(expr || '0');
				expr = String(result);
			} catch (err) {
				expr = 'Error';
			}
			updateDisplay();
			return;
		}

		// value buttons
		if (value) {
			// Prevent two operators in a row (simple guard)
			if (/^[+\-*/.%]$/.test(value) && expr === '') {
				// disallow starting with * or /
				if (value === '+' || value === '-' || value === '(') {
					expr += value;
				}
			} else {
				expr += value;
			}
			updateDisplay();
		}
	});

	// keyboard support
	window.addEventListener('keydown', function (e) {
		if (e.key === 'Enter') {
			e.preventDefault();
			const calcBtn = document.querySelector('.key-equal');
			calcBtn && calcBtn.click();
			return;
		}
		if (e.key === 'Backspace') {
			document.querySelector('.key-del').click();
			return;
		}
		if (e.key === 'Escape') {
			document.querySelector('.key-ac').click();
			return;
		}
		// numbers and operators
		if (/^[0-9+\-*/().%]$/.test(e.key)) {
			const btn = Array.from(document.querySelectorAll('.key')).find(b => b.dataset.value === e.key);
			if (btn) btn.click();
		}
	});

	updateDisplay();
})();
