/* Wires the demo on /siteextract/pro/ to the exporters bundled in siteextract-pro.js.
   File names and contents go in with textContent only. */
(function () {
	'use strict';
	var S = window.SiteExtractPro;
	if (!S) return;

	var byId = function (id) { return document.getElementById(id); };
	var format = byId('pro-format');
	var pages = byId('pro-pages');
	var ts = byId('pro-ts');
	var list = byId('pro-files');
	var code = byId('pro-code');
	var link = byId('pro-download');
	var decoder = new TextDecoder();
	var url = null;

	/* The homepage's own file in each format: the one worth opening first. */
	var HOME = {
		html: 'index.html',
		react: 'src/pages/Home.jsx',
		next: 'src/app/page.jsx',
		vue: 'src/pages/Home.vue',
		nuxt: 'app/pages/index.vue',
		angular: 'src/app/pages/home/home.html',
		svelte: 'src/pages/Home.svelte',
		sveltekit: 'src/routes/+page.svelte',
		astro: 'src/pages/index.astro',
		php: 'index.php',
		wordpress: 'templates/home.php',
		laravel: 'resources/views/pages/home.blade.php',
		django: 'templates/pages/home.html'
	};

	function show(files, path) {
		code.textContent = decoder.decode(files[path]);
		code.parentElement.scrollTo(0, 0);
		Array.prototype.forEach.call(list.querySelectorAll('button'), function (button) {
			button.setAttribute('aria-current', String(button.textContent === path));
		});
	}

	function runText(value) {
		var commands = S.RUN_COMMANDS[value];
		if (commands) return 'To run it: ' + commands.join(', then ');
		return value === 'wordpress'
			? 'Upload the ZIP under Appearance, Themes, Add New Theme.'
			: 'Unzip it and open index.html.';
	}

	function render() {
		var value = format.value;
		/* Only a single page saved as HTML is free. */
		format.querySelector('[value="html"]').text = S.FORMAT_LABELS.html + (pages.value === 'one' ? ' (free)' : '');
		byId('pro-ts-label').toggleAttribute('data-off', S.TYPESCRIPT_FORMATS.indexOf(value) === -1);
		var sample = S.convert(value, ts.checked, pages.value === 'linked');
		var paths = Object.keys(sample.files).sort();

		list.replaceChildren.apply(list, paths.map(function (path) {
			var item = document.createElement('li');
			var button = document.createElement('button');
			button.type = 'button';
			button.textContent = path;
			button.addEventListener('click', function () { show(sample.files, path); });
			item.append(button);
			return item;
		}));
		var home = ts.checked ? HOME[value].replace(/\.jsx$/, '.tsx') : HOME[value];
		show(sample.files, sample.files[home] ? home : 'README.md');

		if (url) URL.revokeObjectURL(url);
		url = URL.createObjectURL(sample.blob);
		link.href = url;
		link.download = sample.name + '.zip';
		byId('pro-meta').textContent = S.plural(paths.length, 'file') + ' \u00b7 ' + S.formatBytes(sample.blob.size);
		byId('pro-run').textContent = runText(value);
	}

	Object.keys(S.FORMAT_LABELS).forEach(function (value) {
		format.add(new Option(S.FORMAT_LABELS[value], value));
	});
	format.value = 'react';
	pages.options[0].text += ' (' + S.PAGE_COUNT + ')';
	byId('pro-sample').srcdoc = S.preview;

	[format, pages, ts].forEach(function (control) { control.addEventListener('change', render); });
	link.addEventListener('click', function () {
		if (typeof gtag === 'function') gtag('event', 'extension_demo', { tool: 'extract-pro-download' });
	});
	render();
})();
