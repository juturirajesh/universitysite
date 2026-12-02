/* =============================================================
   Northbridge University — demo site behaviour
   Plain JavaScript, no dependencies.
   ============================================================= */
(function () {
    'use strict';

    /* Mobile navigation toggle */
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.main-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    /* Highlight the current page in the navigation */
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav a').forEach(function (link) {
        if (link.getAttribute('href') === currentPage) {
            link.setAttribute('aria-current', 'page');
        }
    });

    /* Footer year */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    /* Generic card filter: buttons (data-filter) + optional search box.
       Used by the Academics programmes list and the News page. */
    document.querySelectorAll('[data-filter-scope]').forEach(function (scope) {
        var buttons = scope.querySelectorAll('.filter-btn');
        var search = scope.querySelector('.search-box');
        var items = scope.querySelectorAll('[data-category]');
        var empty = scope.querySelector('.empty-state');
        var activeCategory = 'all';

        function applyFilter() {
            var term = search ? search.value.trim().toLowerCase() : '';
            var visibleCount = 0;
            items.forEach(function (item) {
                var matchesCategory = activeCategory === 'all' ||
                    item.getAttribute('data-category') === activeCategory;
                var matchesTerm = term === '' || item.textContent.toLowerCase().indexOf(term) !== -1;
                var isVisible = matchesCategory && matchesTerm;
                item.style.display = isVisible ? '' : 'none';
                if (isVisible) { visibleCount++; }
            });
            if (empty) { empty.style.display = visibleCount === 0 ? 'block' : 'none'; }
        }

        buttons.forEach(function (button) {
            button.addEventListener('click', function () {
                buttons.forEach(function (b) { b.classList.remove('active'); });
                button.classList.add('active');
                activeCategory = button.getAttribute('data-filter');
                applyFilter();
            });
        });
        if (search) { search.addEventListener('input', applyFilter); }
    });

    /* Client-side form validation (demo only — nothing is sent anywhere) */
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    document.querySelectorAll('form[data-validate]').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var isValid = true;
            form.querySelectorAll('[required]').forEach(function (field) {
                var errorEl = form.querySelector('[data-error-for="' + field.id + '"]');
                var message = '';
                if (field.value.trim() === '') {
                    message = 'This field is required.';
                } else if (field.type === 'email' && !EMAIL_PATTERN.test(field.value.trim())) {
                    message = 'Please enter a valid email address.';
                }
                field.classList.toggle('invalid', message !== '');
                if (errorEl) { errorEl.textContent = message; }
                if (message !== '') { isValid = false; }
            });
            var success = form.querySelector('.form-success');
            if (isValid && success) {
                success.style.display = 'block';
                form.reset();
            }
        });
    });
})();
