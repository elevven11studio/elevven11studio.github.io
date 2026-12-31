/* Buying SiteExtract Pro on /siteextract/pro/. Does nothing until #buy has the license
   server's address in data-api and the product is on sale there. */
(function () {
	'use strict';
	var section = document.getElementById('buy');
	var api = section && section.getAttribute('data-api');
	if (!api) return;

	var byId = function (id) { return document.getElementById(id); };
	var form = byId('buy-form');
	var button = byId('buy-submit');
	var status = byId('buy-status');
	var ORDER = 'e11-pro-order';
	/* How long to wait for a bank to confirm: 40 tries, 3 seconds apart. */
	var TRIES = 40;

	function call(path, body) {
		return fetch(api + '/' + path, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(body)
		}).then(function (response) {
			return response.json().then(function (data) {
				if (!response.ok) throw new Error(data.error || 'server');
				return data;
			});
		});
	}

	function say(text) { status.textContent = text; }

	/* The order is kept so that a reload shows the key again. */
	function savedOrder(value) {
		try {
			if (value === null) localStorage.removeItem(ORDER);
			return localStorage.getItem(ORDER);
		} catch (e) { return null; }
	}

	function showKey(key) {
		say('');
		byId('buy-key').textContent = key;
		byId('buy-offer').hidden = true;
		byId('buy-done').hidden = false;
	}

	function claim(reference, tries) {
		call('claim', { reference: reference }).then(function (answer) {
			if (answer.key) return showKey(answer.key);
			if (tries > 1) {
				say('Waiting for your payment to be confirmed.');
				setTimeout(claim, 3000, reference, tries - 1);
			} else {
				say('Your payment is not confirmed yet. If you paid, reload this page in a few minutes.');
			}
		}).catch(function (error) {
			var gone = {
				expired: 'Your key was shown here for a day after you paid. Contact us if you need it again.',
				refunded: 'This payment was refunded.',
				unknown: '',
				invalid: ''
			};
			if (Object.prototype.hasOwnProperty.call(gone, error.message)) {
				savedOrder(null);
				say(gone[error.message]);
			} else {
				say('Your order could not be checked. Reload the page to try again.');
			}
		});
	}

	form.addEventListener('submit', function (event) {
		event.preventDefault();
		button.disabled = true;
		say('');
		call('checkout', { product: 'siteextract-pro', email: byId('buy-email').value.trim() }).then(function (answer) {
			location.assign(answer.url);
		}).catch(function (error) {
			button.disabled = false;
			say(error.message === 'invalid' ? 'Check your email address.'
				: error.message === 'rate_limited' ? 'Too many tries. Wait an hour, then try again.'
				: 'Payment could not start. Try again in a moment.');
		});
	});
	/* Back from the payment page: the browser may restore this one with the button still off. */
	addEventListener('pageshow', function () { button.disabled = false; });

	byId('buy-copy').addEventListener('click', function () {
		var copy = this;
		navigator.clipboard.writeText(byId('buy-key').textContent).then(function () {
			copy.textContent = 'Copied';
			setTimeout(function () { copy.textContent = 'Copy key'; }, 2000);
		}, function () { getSelection().selectAllChildren(byId('buy-key')); });
	});

	/* Paystack charges naira. Like the rest of the site, visitors abroad see dollars at
	   today's rate. The lookup and formats are in main.js. */
	function showPrice(naira) {
		button.textContent = 'Buy for ' + formatNaira(naira);
		detectCountryCode().then(function (country) {
			if (!country || country === 'NG') return;
			return getNgnPerUsd().then(function () {
				button.textContent = 'Buy for ' + formatUsd(naira);
				byId('buy-naira').textContent = 'Charged as ' + formatNaira(naira) + '. Your bank sets the final dollar amount.';
			});
		}).catch(function () { /* The naira price stays. */ });
	}

	call('price', { product: 'siteextract-pro' }).then(function (price) {
		if (price.currency !== 'NGN') return;
		showPrice(price.amountMinor / 100);
		form.hidden = false;
		byId('buy-soon').hidden = true;
		byId('buy-ask').hidden = true;
	}).catch(function () { /* Not on sale, or no answer: the page stays as it was. */ });

	var order = savedOrder();
	if (order) claim(order, TRIES);
})();
