// Builds the listing cards from listings.js and sets the footer year.
// You should not need to edit this file. Edit listings.js instead.
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var grid = document.getElementById("listings-grid");
  var empty = document.getElementById("listings-empty");
  if (!grid || !empty) return;

  var listings = (typeof LISTINGS !== "undefined" && Array.isArray(LISTINGS)) ? LISTINGS : [];

  if (listings.length === 0) {
    empty.hidden = false;
    return;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function clean(value) {
    return (value === undefined || value === null) ? "" : String(value).trim();
  }

  var officePhone = document.querySelector('#contact .contact-list a[href^="tel:"]');

  listings.forEach(function (item) {
    if (!item) return;
    var address = clean(item.address);
    var city = clean(item.city);
    var photo = clean(item.photo);
    var size = clean(item.size);
    var price = clean(item.price);
    var status = clean(item.status);
    var link = clean(item.link);
    var listedWith = clean(item.listedWith);

    var card = el("article", "card listing-card");

    var photoWrap = el("div", "listing-photo");
    if (photo) {
      var img = document.createElement("img");
      img.src = photo;
      img.alt = address ? "Photo of " + address : "Listing photo";
      img.loading = "lazy";
      img.width = 800;
      img.height = 500;
      photoWrap.appendChild(img);
    }
    if (status) photoWrap.appendChild(el("span", "listing-status", status));
    card.appendChild(photoWrap);

    var body = el("div", "listing-body");
    body.appendChild(el("h3", "", address || "Address coming soon"));
    if (city) body.appendChild(el("p", "listing-city", city));
    var meta = [size, price].filter(Boolean).join("  ·  ");
    if (meta) body.appendChild(el("p", "listing-meta", meta));
    if (listedWith) body.appendChild(el("p", "listing-agent", "Listed with " + listedWith));

    if (Array.isArray(item.spaces) && item.spaces.length) {
      var details = el("details");
      details.appendChild(el("summary", "listing-link", "View " + item.spaces.length + " suites and rates"));
      var spaces = el("ul", "listing-meta");
      item.spaces.forEach(function (space) {
        spaces.appendChild(el("li", "", clean(space)));
      });
      details.appendChild(spaces);
      body.appendChild(details);
    }

    if (item.callOffice === true && officePhone) {
      var callLink = el("a", "listing-link", "Call for details: " + officePhone.textContent.trim());
      callLink.href = officePhone.getAttribute("href");
      body.appendChild(callLink);
    } else if (/^https?:\/\//i.test(link)) {
      var a = el("a", "listing-link", "View details →");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener";
      body.appendChild(a);
    }

    card.appendChild(body);
    grid.appendChild(card);
  });
})();
