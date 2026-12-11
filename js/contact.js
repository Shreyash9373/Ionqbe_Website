/* =========================================================
   Contact links (js/contact.js)
   Every button with data-contact="university" opens an email draft
   to ionQbe with the subject and message already filled in.
   Edit the text below, never the encoded link. The browser-safe
   encoding (%20, line breaks and so on) is done for you.
   ========================================================= */
(function () {
  'use strict';

  var EMAIL = 'info@ionqbe.com';

  // Builds a mailto: link from readable text
  function mailto(subject, body) {
    // \r\n line breaks work in every email app, including Outlook
    var text = body.replace(/\n/g, '\r\n');
    return 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(text);
  }

  var LINKS = {
    university: mailto(
      'Bringing ionQbe to our university',
      [
        'Hi ionQbe team,',
        '',
        "I'd like to explore an ionQbe pilot at our university.",
        '',
        'Name:',
        'Role / designation:',
        'University / college:',
        'Phone number:',
        'Best time to talk:',
        '',
        'Thanks,',
        ''
      ].join('\n')
    )
    // To add another one later (for example a student team), add a key here
    // and put data-contact="student" on the button.
  };

  var buttons = document.querySelectorAll('[data-contact]');
  Array.prototype.forEach.call(buttons, function (el) {
    var link = LINKS[el.getAttribute('data-contact')];
    if (link) el.setAttribute('href', link);
  });
})();