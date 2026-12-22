/*
	StrideAide additions on top of the HTML5 UP "Landed" theme (main.js). Loaded last.
*/

// Keep the product name "D-PoC" on one line (browsers may break a line after its hyphen):
// each one in the page text gets a no-wrap span. Only text is changed, never links or other
// attributes, so a link such as a "D-PoC brochure.pdf" keeps working.
(function () {
	var name = 'D-PoC', found = [], node;
	var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
	while ((node = walker.nextNode()))
		if (node.nodeValue.indexOf(name) !== -1 && !node.parentNode.closest('script, style, .nowrap'))
			found.push(node);
	found.forEach(function (text) {
		var frag = document.createDocumentFragment();
		text.nodeValue.split(name).forEach(function (part, i) {
			if (i > 0) {
				var span = document.createElement('span');
				span.className = 'nowrap';
				span.textContent = name;
				frag.appendChild(span);
			}
			if (part) frag.appendChild(document.createTextNode(part));
		});
		text.parentNode.replaceChild(frag, text);
	});
})();

// Enquiry forms (_includes/enquiry-form.html): sent through Web3Forms without leaving the page.
// Without a form key (Pages CMS → Contact & footer), the answers open as an email instead.
document.querySelectorAll('form.enquiry-form').forEach(function (form) {
	var status = form.querySelector('.form-status'),
		send = form.querySelector('[type="submit"]'),
		email = form.dataset.email;

	// A button can open the form with "I'm interested in" already chosen, e.g.
	// /partner-with-us.html?interest=footwear#enquiry picks "Dynamic Self-Offloading Footwear".
	// Matching ignores case, spaces and punctuation; an exact match wins over a partial one.
	var wanted = new URLSearchParams(location.search).get('interest'),
		select = form.querySelector('select[name="interest"]');
	if (wanted && select) {
		var key = function (text) { return text.toLowerCase().replace(/[^a-z0-9]/g, ''); },
			want = key(wanted),
			options = Array.prototype.filter.call(select.options, function (o) { return !o.disabled; }),
			match = options.filter(function (o) { return key(o.text) === want; })[0] ||
				options.filter(function (o) { return want && key(o.text).indexOf(want) !== -1; })[0];
		if (match) select.value = match.value;
	}

	// Check the fields here rather than with the browser's pop-ups: each field that needs fixing
	// gets a red border and the reason under it, updated as the visitor types.
	form.noValidate = true;
	function explain(field) {
		var note = document.getElementById(field.id + '-error');
		if (!note) {
			note = document.createElement('p');
			note.className = 'field-error';
			note.id = field.id + '-error';
			field.parentNode.appendChild(note);
			field.setAttribute('aria-describedby', note.id);
		}
		note.textContent = field.validationMessage;
	}
	form.addEventListener('invalid', function (event) { explain(event.target); }, true);
	form.addEventListener('input', function (event) {
		if (form.classList.contains('checked') && event.target.willValidate) explain(event.target);
	});

	form.addEventListener('submit', function (event) {
		event.preventDefault();
		form.classList.add('checked');
		if (!form.checkValidity()) {
			status.textContent = 'Please complete the fields marked in red before sending.';
			form.querySelector(':invalid').focus();
			return;
		}
		status.textContent = '';
		var data = new FormData(form);

		if (!data.get('access_key')) {
			var body = Array.prototype.map.call(form.querySelectorAll('label'), function (label) {
				return label.textContent + ': ' + data.get(document.getElementById(label.htmlFor).name);
			}).join('\n');
			location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(data.get('subject')) +
				'&body=' + encodeURIComponent(body);
			return;
		}

		send.disabled = true;
		status.textContent = 'Sending…';
		fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
			.then(function (response) { return response.json(); })
			.then(function (result) {
				if (!result.success) throw new Error(result.message);
				form.reset();
				form.classList.remove('checked');
				status.textContent = form.dataset.thanks || 'Thank you. We’ll get back to you soon.';
			})
			.catch(function () {
				status.textContent = 'Sorry, that didn’t go through. Please email us at ' + email + '.';
			})
			.then(function () { send.disabled = false; });
	});
});
