(function () {
  'use strict';

  var PREFIX = '../';
  var ROUTES = {
    splash: '1._splash_screen/code.html',
    onboarding: '2._onboarding/code.html',
    login: '3._login/code.html',
    home: '4._home_dashboard/code.html',
    search: '5._search_books/code.html',
    categories: '6._book_categories/code.html',
    details: '7._book_details/code.html',
    borrow: '8._borrow_book/code.html',
    borrowed: '9._my_borrowed_books/code.html',
    history: '10._borrowing_history/code.html',
    notifications: '11._notifications/code.html',
    profile: '12._profile_settings/code.html'
  };

  function route(name) {
    return PREFIX + ROUTES[name];
  }

  var BOOKS = [
    { id: 'algorithms', title: 'Introduction to Algorithms', shortTitle: 'Intro to Algorithms', author: 'Thomas H. Cormen', shortAuthor: 'Thomas Cormen', category: 'Computer Science', copies: 3, shelf: 'Shelf CS-402', isbn: '978-0262046305', edition: '4th Edition', cover: 'images/image_1.png', description: 'Comprehensive textbook covering data structures, graph algorithms, dynamic programming, and complexity analysis.' },
    { id: 'ai', title: 'Artificial Intelligence', author: 'Stuart Russell', shortAuthor: 'Stuart Russell', category: 'AI & ML', copies: 2, shelf: 'Shelf AI-118', isbn: '978-0134610993', edition: '4th Edition', cover: 'images/image_1.png', description: 'A modern introduction to intelligent agents, search, learning, reasoning, and artificial intelligence.' },
    { id: 'data', title: 'Data-Intensive Applications', author: 'Martin Kleppmann', shortAuthor: 'Martin Kleppmann', category: 'Engineering', copies: 0, shelf: 'Checked out', isbn: '978-1449373320', edition: '1st Edition', cover: 'images/image_1.png', description: 'A practical guide to reliable, scalable, and maintainable data systems.' },
    { id: 'math', title: 'Linear Algebra Done Right', author: 'Sheldon Axler', shortAuthor: 'Sheldon Axler', category: 'Mathematics', copies: 4, shelf: 'Shelf MA-205', isbn: '978-3031410255', edition: '4th Edition', cover: 'images/image_1.png', description: 'An approach to linear algebra that emphasizes vector spaces and linear transformations.' },
    { id: 'literature', title: 'Modern World Literature', author: 'Elena Rostova', shortAuthor: 'Elena Rostova', category: 'Literature', copies: 2, shelf: 'Shelf LI-310', isbn: '978-0000000001', edition: '1st Edition', cover: 'images/image_2.png', description: 'Selected modern literary works representing cultures and movements around the world.' }
  ];

  function getJSON(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function formatDate(date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function addDays(date, days) {
    var result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  function seedState() {
    if (!localStorage.getItem('alderbrook_password')) {
      localStorage.setItem('alderbrook_password', 'alderbrook2026');
    }
    if (!localStorage.getItem('alderbrook_profile')) {
      setJSON('alderbrook_profile', {
        name: 'Zoya Bibi',
        email: 'zoya@alderbrook.edu',
        studentId: 'AU-2026-4819',
        program: 'B.S. Computer Science • Senior'
      });
    }
    if (!localStorage.getItem('alderbrook_loans')) {
      setJSON('alderbrook_loans', [
        { id: 'loan-data', bookId: 'data', borrowDate: '2026-12-12', dueDate: '2026-12-24', status: 'active' },
        { id: 'loan-ai', bookId: 'ai', borrowDate: '2026-12-14', dueDate: '2026-12-28', status: 'active' },
        { id: 'loan-math', bookId: 'math', borrowDate: '2026-12-21', dueDate: '2027-01-04', status: 'active' }
      ]);
    }
    if (!localStorage.getItem('alderbrook_history')) setJSON('alderbrook_history', []);
    if (!localStorage.getItem('alderbrook_notifications')) setJSON('alderbrook_notifications', []);
    if (!localStorage.getItem('alderbrook_books')) {
      var availability = {};
      BOOKS.forEach(function (book) { availability[book.id] = book.copies; });
      setJSON('alderbrook_books', availability);
    }
  }

  seedState();

  var pathname = location.pathname.toLowerPage ? location.pathname.toLowerPage() : location.pathname.toLowerCase();
  var isProtected = /4\._home_dashboard|5\._search_books|6\._book_categories|7\._book_details|8\._borrow_book|9\._my_borrowed_books|10\._borrowing_history|11\._notifications|12\._profile_settings/.test(pathname);
  var rememberedSession = localStorage.getItem('alderbrook_remembered_session');
  if (rememberedSession && !sessionStorage.getItem('alderbrook_session')) {
    sessionStorage.setItem('alderbrook_session', rememberedSession);
  }
  if (isProtected && !sessionStorage.getItem('alderbrook_session') && !localStorage.getItem('alderbrook_remembered_session')) {
    location.replace(route('login'));
    return;
  }

  function normalizeLinks() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href === '#') return;
      if (href.indexOf('home-dashboard') !== -1) a.href = route('home');
      else if (href.indexOf('login/') !== -1 || href.indexOf('LoginScreen') !== -1) a.href = route('login');
      else if (href.indexOf('onboarding') !== -1) a.href = route('onboarding');
      else if (href.indexOf('search-books') !== -1) a.href = route('search');
      else if (href.indexOf('book-categories') !== -1) a.href = route('categories');
      else if (href.indexOf('book-details') !== -1) a.href = route('details');
      else if (href.indexOf('borrow-book') !== -1) a.href = route('borrow');
      else if (href.indexOf('my-borrowed-books') !== -1) a.href = route('borrowed');
      else if (href.indexOf('borrowing-history') !== -1) a.href = route('history');
      else if (href.indexOf('notifications') !== -1) a.href = route('notifications');
      else if (href.indexOf('user-profile') !== -1) a.href = route('profile');
    });
  }

  normalizeLinks();

  function setLinkSelectedBook(a) {
    var text = (a.textContent || '').toLowerCase();
    var title = text.indexOf('algorithms') !== -1 ? 'algorithms'
      : text.indexOf('artificial') !== -1 ? 'ai'
      : text.indexOf('data') !== -1 ? 'data'
      : text.indexOf('linear') !== -1 || text.indexOf('mathematics') !== -1 ? 'math'
      : text.indexOf('literature') !== -1 ? 'literature'
      : null;
    if (title) localStorage.setItem('alderbrook_selected_book', title);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a) {
      setLinkSelectedBook(a);
      if (/4\._home_dashboard/.test(pathname) && a.getAttribute('href') && a.getAttribute('href').indexOf('search-books') !== -1) {
        var text = (a.textContent || '').toLowerCase();
        var category = text.indexOf('engineering') !== -1 ? 'Engineering'
          : text.indexOf('ai') !== -1 || text.indexOf('intelligence') !== -1 ? 'AI & ML'
          : text.indexOf('mathematics') !== -1 ? 'Mathematics'
          : text.indexOf('literature') !== -1 ? 'Literature'
          : null;
        if (category) a.href = route('search') + '?category=' + encodeURIComponent(category);
      }
    }
  });

  var params = new URLSearchParams(location.search);
  var selectedId = params.get('book') || localStorage.getItem('alderbrook_selected_book') || 'algorithms';
  var selectedBook = BOOKS.find(function (b) { return b.id === selectedId; }) || BOOKS[0];
  var availability = getJSON('alderbrook_books', {});
  if (typeof availability[selectedBook.id] === 'number') selectedBook.copies = availability[selectedBook.id];

  if (/4\._home_dashboard/.test(pathname)) {
    var homeProfile = getJSON('alderbrook_profile', {});
    var greeting = document.querySelector('header p');
    if (greeting) greeting.textContent = 'Good Morning, ' + (homeProfile.name ? homeProfile.name.split(' ')[0] : 'Zoya');
    var homeAvatarLetter = document.getElementById('avatar-letter');
    var homeAvatarImg = document.getElementById('avatar-img');
    if (homeAvatarLetter) homeAvatarLetter.textContent = (homeProfile.name || 'Zoya Bibi').charAt(0).toUpperCase();
    var homeAvatar = localStorage.getItem('alderbrook_avatar_data');
    if (homeAvatar && homeAvatarImg) {
      homeAvatarImg.src = homeAvatar;
      homeAvatarImg.hidden = false;
      if (homeAvatarLetter) homeAvatarLetter.hidden = true;
    }
    document.querySelectorAll('main a[href*="book-details"]').forEach(function (link) {
      var text = (link.textContent || '').toLowerCase();
      var id = text.indexOf('algorithms') !== -1 ? 'algorithms'
        : text.indexOf('artificial') !== -1 ? 'ai'
        : text.indexOf('data') !== -1 ? 'data'
        : text.indexOf('linear') !== -1 ? 'math'
        : text.indexOf('literature') !== -1 ? 'literature'
        : null;
      if (id) link.href = route('details') + '?book=' + encodeURIComponent(id);
    });
  }

  if (/1\._splash_screen/.test(pathname)) {
    setTimeout(function () {
      var target = sessionStorage.getItem('alderbrook_session') || localStorage.getItem('alderbrook_remembered_session') ? route('home') : route('onboarding');
      location.replace(target);
    }, 2200);
  }

  if (/3\._login/.test(pathname)) {
    var loginForm = document.getElementById('login-form');
    var email = document.getElementById('email-input');
    var password = document.getElementById('password-input');
    var errorBox = document.getElementById('login-error');
    var errorText = document.getElementById('login-error-text');
    function submitLogin(e) {
      e.preventDefault();
      var value = email.value.trim();
      var pass = password.value.trim();
      var savedPassword = localStorage.getItem('alderbrook_password');
      if (!/^[^\s@]+@alderbrook\.edu$/i.test(value) || pass !== savedPassword) {
        errorText.textContent = 'Please enter a valid @alderbrook.edu email and password.';
        errorBox.hidden = false;
        return;
      }
      sessionStorage.setItem('alderbrook_session', value);
      var remember = document.querySelector('#login-form input[type="checkbox"]');
      if (remember && remember.checked) localStorage.setItem('alderbrook_remembered_session', value);
      else localStorage.removeItem('alderbrook_remembered_session');
      location.href = route('home');
    }
    var loginLink = document.getElementById('login-submit-link');
    var ssoLink = document.getElementById('sso-login-link');
    loginLink.addEventListener('click', submitLogin);
    ssoLink.addEventListener('click', function (e) {
      e.preventDefault();
      sessionStorage.setItem('alderbrook_session', 'zoya@alderbrook.edu');
      var remember = document.querySelector('#login-form input[type="checkbox"]');
      if (remember && remember.checked) localStorage.setItem('alderbrook_remembered_session', 'zoya@alderbrook.edu');
      location.href = route('home');
    });
    var forgot = document.querySelector('a[href="#"]');
    if (forgot) forgot.addEventListener('click', function (e) {
      e.preventDefault();
      errorText.textContent = 'Password reset instructions will be sent to your Alderbrook email.';
      errorBox.hidden = false;
    });
  }

  if (/5\._search_books/.test(pathname)) {
    var input = document.getElementById('search-input');
    var category = params.get('category');
    var query = params.get('q');
    var resultsList = document.getElementById('results-list');
    var resultsCount = document.getElementById('results-count');
    var emptyState = document.getElementById('empty-state');
    var availableBtn = document.getElementById('filter-available-btn');
    var searchObserver = null;

    function renderCatalog() {
      var q = input.value.trim().toLowerCase();
      var activeScope = 'all';
      document.querySelectorAll('.scope-btn').forEach(function (btn) {
        if (btn.className.indexOf('bg-primary') !== -1) activeScope = btn.dataset.scope;
      });
      var availableOnly = availableBtn && availableBtn.getAttribute('aria-pressed') === 'true';
      var availabilityData = getJSON('alderbrook_books', {});
      var filtered = BOOKS.filter(function (book) {
        var copies = typeof availabilityData[book.id] === 'number' ? availabilityData[book.id] : book.copies;
        if (availableOnly && copies <= 0) return false;
        if (!q) return true;
        if (activeScope === 'title') return book.title.toLowerCase().indexOf(q) !== -1;
        if (activeScope === 'author') return book.author.toLowerCase().indexOf(q) !== -1;
        return book.title.toLowerCase().indexOf(q) !== -1 ||
          book.author.toLowerCase().indexOf(q) !== -1 ||
          book.category.toLowerCase().indexOf(q) !== -1 ||
          (q === 'computer science' && book.category === 'Computer Science');
      });

      if (searchObserver) searchObserver.disconnect();
      resultsCount.textContent = 'Showing ' + filtered.length + (filtered.length === 1 ? ' book' : ' books');
      emptyState.hidden = filtered.length > 0;
      resultsList.innerHTML = filtered.map(function (book) {
        var copies = typeof availabilityData[book.id] === 'number' ? availabilityData[book.id] : book.copies;
        var badge = copies > 0
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Available (' + copies + ')</span>'
          : '<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm">Checked Out</span>';
        return '<a href="' + route('details') + '?book=' + encodeURIComponent(book.id) + '" class="bg-surface-container rounded-lg border border-outline-variant p-gutter-sm shadow-sm flex items-center gap-gutter-md hover:border-secondary transition-colors duration-state-change">' +
          '<img src="' + book.cover + '" alt="' + book.title + '" class="w-14 h-20 rounded-sm object-cover shrink-0 border border-outline-variant">' +
          '<div class="flex-1 min-w-0 flex flex-col gap-1">' +
            '<h2 class="font-title text-title-md text-on-surface truncate">' + book.title + '</h2>' +
            '<p class="font-body text-body-sm text-on-surface-variant truncate">' + book.author + ' • ' + book.shelf + '</p>' +
            '<div class="pt-0.5">' + badge + '</div>' +
          '</div>' +
          '<span class="material-symbols-outlined text-on-surface-variant text-[20px] shrink-0" aria-hidden="true">chevron_right</span>' +
        '</a>';
      }).join('');
      if (searchObserver) searchObserver.observe(resultsList, { childList: true, subtree: true });
    }

    if (category) {
      input.value = category;
      input.dispatchEvent(new Event('input'));
    } else if (query) {
      input.value = query;
      input.dispatchEvent(new Event('input'));
    }
    input.addEventListener('input', renderCatalog);
    if (availableBtn) availableBtn.addEventListener('click', function () { setTimeout(renderCatalog, 0); });
    document.querySelectorAll('.scope-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setTimeout(renderCatalog, 0); });
    });
    document.getElementById('clear-search').addEventListener('click', function () { setTimeout(renderCatalog, 0); });
    document.getElementById('reset-filters').addEventListener('click', function () { setTimeout(renderCatalog, 0); });
    renderCatalog();
    if (window.MutationObserver) {
      searchObserver = new MutationObserver(renderCatalog);
      searchObserver.observe(document.getElementById('results-list'), { childList: true, subtree: true });
    }
  }

  if (/6\._book_categories/.test(pathname)) {
    document.querySelectorAll('main a[href]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var heading = a.querySelector('h2');
        var category = heading ? heading.textContent.trim() : '';
        if (category === 'Artificial Intelligence') category = 'AI & ML';
        location.href = route('search') + '?category=' + encodeURIComponent(category);
      });
    });
  }

  if (/7\._book_details/.test(pathname)) {
    var cover = document.querySelector('main img');
    var title = document.querySelector('main h2');
    var author = document.querySelector('main h2 + p');
    var category = document.querySelector('main section:first-child span');
    var availability = document.querySelector('main section:first-child > div:last-child');
    var description = document.querySelector('main section:nth-of-type(2) p');
    var isbn = document.querySelector('main section:nth-of-type(2) .font-mono');
    if (cover) { cover.src = selectedBook.cover; cover.alt = selectedBook.title + ' book cover'; }
    if (title) title.textContent = selectedBook.title;
    if (author) author.textContent = selectedBook.author + ' • ' + selectedBook.edition;
    if (category) category.textContent = selectedBook.category;
    if (description) description.textContent = selectedBook.description;
    if (isbn) isbn.textContent = selectedBook.isbn;
    if (availability) {
      var available = selectedBook.copies > 0;
      availability.className = 'w-full rounded-md ' + (available ? 'bg-success-container text-on-success-container' : 'bg-error-container text-on-error-container') + ' px-gutter-md py-gutter-sm flex items-center justify-center gap-gutter-xs';
      availability.innerHTML = '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">' + (available ? 'check_circle' : 'error') + '</span><span class="font-label text-label-md" data-design-text-token="label-md">' + (available ? 'Available • ' + selectedBook.copies + ' copies (' + selectedBook.shelf + ')' : 'Unavailable • 0 copies') + '</span>';
    }
    var borrowLink = document.querySelector('a[href*="borrow-book"]');
    if (borrowLink) {
      borrowLink.href = route('borrow') + '?book=' + encodeURIComponent(selectedBook.id);
    }
  }

  if (/8\._borrow_book/.test(pathname)) {
    var h2 = document.querySelector('main section section h2') || document.querySelector('main section:nth-of-type(2) h2');
    var selectedSummary = document.querySelector('main > section:first-of-type');
    var selectedTitleNode = selectedSummary ? selectedSummary.querySelector('h2') : null;
    var selectedCategoryNode = selectedSummary ? selectedSummary.querySelector('span') : null;
    var selectedAuthorNode = selectedSummary ? selectedSummary.querySelector('p') : null;
    var selectedCover = selectedSummary ? selectedSummary.querySelector('img') : null;
    var selectedIsbnNode = selectedSummary ? selectedSummary.querySelector('.font-mono') : null;
    if (selectedTitleNode) selectedTitleNode.textContent = selectedBook.title;
    if (selectedCategoryNode) selectedCategoryNode.textContent = selectedBook.category;
    if (selectedAuthorNode) selectedAuthorNode.textContent = selectedBook.author + ' • ' + selectedBook.edition;
    if (selectedCover) { selectedCover.src = selectedBook.cover; selectedCover.alt = selectedBook.title; }
    if (selectedIsbnNode) selectedIsbnNode.textContent = 'ISBN ' + selectedBook.isbn;

    var profile = getJSON('alderbrook_profile', {});
    var borrower = document.querySelector('main dl dd');
    if (borrower) borrower.textContent = (profile.name || 'Zoya Bibi') + ' (' + (profile.studentId || 'AU-2026-4819') + ')';

    var today = new Date();
    var due = addDays(today, 14);
    var borrowDateNodes = document.querySelectorAll('main dl dd');
    if (borrowDateNodes[1]) borrowDateNodes[1].textContent = formatDate(today);
    if (borrowDateNodes[3]) borrowDateNodes[3].textContent = formatDate(due);

    var confirm = document.getElementById('confirm-borrow-btn');
    confirm.addEventListener('click', function () {
      var loans = getJSON('alderbrook_loans', []);
      var duplicate = loans.some(function (loan) { return loan.status === 'active' && loan.bookId === selectedBook.id; });
      if (selectedBook.copies <= 0 || duplicate) {
        document.getElementById('panel-confirm').hidden = true;
        document.getElementById('panel-success').hidden = true;
        document.getElementById('panel-unavailable').hidden = false;
        document.getElementById('step-1-circle').className = 'w-6 h-6 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center';
        document.getElementById('step-1-circle').textContent = '1';
        document.getElementById('step-1-label').className = 'font-label text-label-md text-primary font-semibold';
        document.getElementById('stepper-line').className = 'h-full w-0 bg-primary transition-all duration-state-change';
        return;
      }
      var reference = 'ALB-' + today.getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
      loans.push({
        id: 'loan-' + Date.now(),
        bookId: selectedBook.id,
        borrowDate: today.toISOString().slice(0, 10),
        dueDate: due.toISOString().slice(0, 10),
        status: 'active',
        reference: reference
      });
      setJSON('alderbrook_loans', loans);
      selectedBook.copies = Math.max(0, selectedBook.copies - 1);
      var bookAvailability = getJSON('alderbrook_books', {});
      bookAvailability[selectedBook.id] = selectedBook.copies;
      setJSON('alderbrook_books', bookAvailability);
      var notifications = getJSON('alderbrook_notifications', []);
      notifications.unshift({ id: 'n-' + Date.now(), category: 'loan', unread: true, title: 'Book Borrowed', text: '"' + selectedBook.title + '" checked out. Due date: ' + formatDate(due) + '.' });
      setJSON('alderbrook_notifications', notifications);
      var successText = document.querySelector('#panel-success strong');
      if (successText) successText.textContent = formatDate(due);
      var referenceNode = document.querySelector('#panel-success .font-mono');
      if (referenceNode) referenceNode.textContent = reference;
      document.getElementById('panel-confirm').hidden = true;
      document.getElementById('panel-unavailable').hidden = true;
      document.getElementById('panel-success').hidden = false;
      document.getElementById('step-1-circle').className = 'w-6 h-6 rounded-full bg-success text-on-primary font-label text-label-sm flex items-center justify-center';
      document.getElementById('step-1-circle').textContent = '✓';
      document.getElementById('stepper-line').className = 'h-full w-full bg-primary transition-all duration-state-change';
      document.getElementById('step-2-circle').className = 'w-6 h-6 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center';
    });

    var waitlistBtn = document.getElementById('waitlist-btn');
    if (waitlistBtn) waitlistBtn.addEventListener('click', function () {
      var waitlist = getJSON('alderbrook_waitlist', []);
      if (waitlist.indexOf(selectedBook.id) === -1) {
        waitlist.push(selectedBook.id);
        setJSON('alderbrook_waitlist', waitlist);
      }
    });
  }

  if (/9\._my_borrowed_books/.test(pathname)) {
    var loans = getJSON('alderbrook_loans', []).filter(function (l) { return l.status === 'active'; });
    var cards = document.querySelectorAll('main article');
    var headerCount = document.querySelector('header p');
    if (headerCount) headerCount.textContent = loans.length + ' active loans • 8 book limit';

    function returnLoan(card, loan) {
      var all = getJSON('alderbrook_loans', []);
      var target = all.find(function (l) { return l.id === loan.id; });
      if (!target) return;
      target.status = 'returned';
      target.returnDate = new Date().toISOString().slice(0, 10);
      setJSON('alderbrook_loans', all);
      var bookAvailability = getJSON('alderbrook_books', {});
      var book = BOOKS.find(function (b) { return b.id === loan.bookId; });
      if (book) {
        bookAvailability[book.id] = (bookAvailability[book.id] || 0) + 1;
        setJSON('alderbrook_books', bookAvailability);
      }
      var history = getJSON('alderbrook_history', []);
      history.unshift(target);
      setJSON('alderbrook_history', history);
      card.hidden = true;
      var remaining = getJSON('alderbrook_loans', []).filter(function (l) { return l.status === 'active'; }).length;
      if (headerCount) headerCount.textContent = remaining + ' active loans • 8 book limit';
    }

    cards.forEach(function (card, index) {
      var loan = loans[index];
      if (!loan) { card.hidden = true; return; }
      var book = BOOKS.find(function (b) { return b.id === loan.bookId; });
      if (!book) { card.hidden = true; return; }
      var titleNode = card.querySelector('h2');
      if (titleNode) titleNode.textContent = book.title;
      var dueNode = card.querySelector('p');
      if (dueNode) {
        var due = new Date(loan.dueDate + 'T12:00:00');
        dueNode.innerHTML = 'Due: <strong class="text-on-surface tabular-nums">' + formatDate(due) + '</strong>';
      }
      var img = card.querySelector('img');
      if (img) { img.src = book.cover; img.alt = book.title; }
      var button = card.querySelector('button');
      if (button) button.addEventListener('click', function () { returnLoan(card, loan); });
      var renew = card.querySelectorAll('button')[1];
      if (renew) renew.addEventListener('click', function () {
        loan.dueDate = new Date(addDays(new Date(loan.dueDate + 'T12:00:00'), 14)).toISOString().slice(0, 10);
        var all = getJSON('alderbrook_loans', []);
        var target = all.find(function (l) { return l.id === loan.id; });
        if (target) { target.dueDate = loan.dueDate; setJSON('alderbrook_loans', all); }
        if (dueNode) dueNode.innerHTML = 'Due: <strong class="text-on-surface tabular-nums">' + formatDate(new Date(loan.dueDate + 'T12:00:00')) + '</strong>';
        renew.disabled = true;
        renew.textContent = 'Renewed';
      });
    });
    if (loans.length > cards.length) {
      var template = cards[cards.length - 1];
      for (var extraIndex = cards.length; extraIndex < loans.length; extraIndex++) {
        var extraLoan = loans[extraIndex];
        var extraBook = BOOKS.find(function (b) { return b.id === extraLoan.bookId; });
        if (!extraBook) continue;
        var extraCard = template.cloneNode(true);
        extraCard.hidden = false;
        var extraTitle = extraCard.querySelector('h2');
        if (extraTitle) extraTitle.textContent = extraBook.title;
        var extraImg = extraCard.querySelector('img');
        if (extraImg) { extraImg.src = extraBook.cover; extraImg.alt = extraBook.title; }
        var extraDue = extraCard.querySelector('p');
        if (extraDue) extraDue.innerHTML = 'Due: <strong class="text-on-surface tabular-nums">' + formatDate(new Date(extraLoan.dueDate + 'T12:00:00')) + '</strong>';
        var extraReturn = extraCard.querySelector('#return-desk-btn');
        if (extraReturn) extraReturn.addEventListener('click', function (cardToHide, loanToReturn) {
          return function () { returnLoan(cardToHide, loanToReturn); };
        }(extraCard, extraLoan));
        template.parentNode.appendChild(extraCard);
      }
    }
  }

  if (/10\._borrowing_history/.test(pathname)) {
    var history = getJSON('alderbrook_history', []);
    if (history.length) {
      var main = document.querySelector('main');
      var firstGroup = document.querySelector('.history-group');
      history.forEach(function (loan) {
        var book = BOOKS.find(function (b) { return b.id === loan.bookId; });
        if (!book || !firstGroup) return;
        var template = firstGroup.querySelector('article');
        if (!template) return;
        var card = template.cloneNode(true);
        var title = card.querySelector('h3');
        var author = card.querySelector('p');
        var dates = card.querySelectorAll('.border-t span');
        var img = card.querySelector('img');
        var links = card.querySelectorAll('a');
        if (title) title.textContent = book.title;
        if (author) author.textContent = book.author;
        if (dates[0]) dates[0].textContent = 'Borrowed: ' + formatDate(new Date(loan.borrowDate + 'T12:00:00')).replace(', ' + new Date(loan.borrowDate + 'T12:00:00').getFullYear(), '');
        if (dates[1]) dates[1].textContent = 'Returned: ' + formatDate(new Date(loan.returnDate + 'T12:00:00')).replace(', ' + new Date(loan.returnDate + 'T12:00:00').getFullYear(), '');
        if (img) { img.src = book.cover; img.alt = book.title; }
        links.forEach(function (link) {
          link.addEventListener('click', function () {
            localStorage.setItem('alderbrook_selected_book', book.id);
          });
        });
        firstGroup.querySelector('div').appendChild(card);
      });
    }
    var semesterFilter = document.getElementById('semester-filter');
    if (semesterFilter) semesterFilter.addEventListener('change', function () {
      var value = semesterFilter.value;
      document.querySelectorAll('section.history-group').forEach(function (group) {
        group.hidden = value !== 'all' && group.dataset.semester !== value;
      });
    });
    document.querySelectorAll('a[href*="borrow-book"]').forEach(function (link) {
      var card = link.closest('article');
      var title = card ? (card.querySelector('h3') || {}).textContent : '';
      var book = BOOKS.find(function (b) { return b.title === title; });
      if (book) link.href = route('borrow') + '?book=' + encodeURIComponent(book.id);
    });
  }

  if (/11\._notifications/.test(pathname)) {
    var custom = getJSON('alderbrook_notifications', []);
    var list = document.getElementById('notif-list');
    custom.forEach(function (note) {
      var template = list.querySelector('.notif-item[data-category="loan"]') || list.querySelector('.notif-item');
      if (!template) return;
      var item = template.cloneNode(true);
      item.dataset.category = note.category;
      item.dataset.unread = note.unread ? 'true' : 'false';
      var title = item.querySelector('h2');
      var text = item.querySelector('p');
      var time = item.querySelector('.font-label');
      if (title) title.textContent = note.title;
      if (text) text.textContent = note.text;
      if (time) time.textContent = 'Loan Update • Just now';
      list.insertBefore(item, list.firstChild);
    });
    var storedUnread = getJSON('alderbrook_notification_read', []);
    document.querySelectorAll('.notif-item').forEach(function (item, index) {
      var key = item.querySelector('h2') ? item.querySelector('h2').textContent : 'notification-' + index;
      if (storedUnread.indexOf(key) !== -1) {
        item.dataset.unread = 'false';
        item.classList.remove('bg-unread', 'border-secondary/30');
        item.classList.add('bg-surface-container', 'border-outline-variant');
        var dot = item.querySelector('.unread-dot');
        if (dot) dot.hidden = true;
      }
      item.addEventListener('click', function () {
        if (item.dataset.unread !== 'true') return;
        item.dataset.unread = 'false';
        item.classList.remove('bg-unread', 'border-secondary/30');
        item.classList.add('bg-surface-container', 'border-outline-variant');
        var dot = item.querySelector('.unread-dot');
        if (dot) dot.hidden = true;
        var read = getJSON('alderbrook_notification_read', []);
        if (read.indexOf(key) === -1) { read.push(key); setJSON('alderbrook_notification_read', read); }
      });
    });
    var markRead = document.getElementById('mark-read-btn');
    if (markRead) markRead.addEventListener('click', function () {
      var read = getJSON('alderbrook_notification_read', []);
      document.querySelectorAll('.notif-item').forEach(function (item) {
        var key = item.querySelector('h2') ? item.querySelector('h2').textContent : '';
        item.dataset.unread = 'false';
        item.classList.remove('bg-unread', 'border-secondary/30');
        item.classList.add('bg-surface-container', 'border-outline-variant');
        var dot = item.querySelector('.unread-dot');
        if (dot) dot.hidden = true;
        if (read.indexOf(key) === -1) read.push(key);
      });
      setJSON('alderbrook_notification_read', read);
      var badge = document.getElementById('nav-badge');
      if (badge) badge.hidden = true;
    });
  }

  if (/12\._profile_settings/.test(pathname)) {
    var profile = getJSON('alderbrook_profile', {});
    var name = document.querySelector('section h2');
    var email = document.querySelector('section h2 + p');
    var program = document.querySelector('section h2 + p + span');
    if (name) name.textContent = profile.name || 'Zoya Bibi';
    if (email) email.textContent = profile.email || 'zoya@alderbrook.edu';
    if (program) program.textContent = profile.program || 'B.S. Computer Science • Senior';

    var signOutLink = document.querySelector('#sign-out-modal a');
    if (signOutLink) signOutLink.addEventListener('click', function (e) {
      e.preventDefault();
      sessionStorage.removeItem('alderbrook_session');
      localStorage.removeItem('alderbrook_remembered_session');
      location.href = route('login');
    });

    var prefs = getJSON('alderbrook_preferences', { push: true, dark: false });
    var boxes = document.querySelectorAll('input[type="checkbox"]');
    if (boxes[0]) { boxes[0].checked = prefs.dark; boxes[0].addEventListener('change', function () { prefs.dark = boxes[0].checked; setJSON('alderbrook_preferences', prefs); }); }
    if (boxes[1]) { boxes[1].checked = prefs.push; boxes[1].addEventListener('change', function () { prefs.push = boxes[1].checked; setJSON('alderbrook_preferences', prefs); }); }

    var placeholderLinks = document.querySelectorAll('a[href="#"]');
    placeholderLinks.forEach(function (placeholderLink) {
      placeholderLink.addEventListener('click', function (e) {
        e.preventDefault();
        var label = (placeholderLink.textContent || '').toLowerCase();
        if (label.indexOf('security') !== -1) {
          var newPassword = prompt('Enter a new account password (minimum 4 characters)');
          if (newPassword && newPassword.length >= 4) {
            localStorage.setItem('alderbrook_password', newPassword);
            alert('Password updated.');
          } else if (newPassword) {
            alert('Password must contain at least 4 characters.');
          }
        } else {
          var newName = prompt('Display name', profile.name || 'Zoya Bibi');
          if (!newName) return;
          var newEmail = prompt('University email', profile.email || 'zoya@alderbrook.edu');
          if (!newEmail) return;
          profile.name = newName.trim();
          profile.email = newEmail.trim();
          setJSON('alderbrook_profile', profile);
          if (name) name.textContent = profile.name;
          if (email) email.textContent = profile.email;
        }
      });
    });

    var loans = getJSON('alderbrook_loans', []).filter(function (loan) { return loan.status === 'active'; });
    var active = document.querySelectorAll('section dl dd')[1];
    if (active) active.textContent = loans.length + ' / 8 books';
  }
})();
