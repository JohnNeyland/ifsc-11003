// Wait until the page is loaded, then start each Cycle example.
$(document).ready(function () {

  // Photo gallery: fade between images every 3 seconds
  $('#slideshow').cycle({
    fx: 'fade',
    timeout: 4000
  });

  // Fact rotator: fade between facts every 5 seconds
  $('#quotes').cycle({
    fx: 'fade',
    timeout: 5000
  });

  // News ticker: scroll headlines up every 4 seconds
  $('#ticker').cycle({
    fx: 'scrollUp',
    timeout: 4000
  });

});
