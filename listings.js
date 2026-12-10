/*
 * =====================================================================
 *  LISTINGS - THIS IS THE ONLY FILE YOU EDIT TO CHANGE YOUR LISTINGS
 * =====================================================================
 *
 *  Each listing is one block between curly braces { ... }.
 *  Blocks are separated by a comma. The whole list sits between
 *  the square brackets [ ... ].
 *
 *  FIELDS (keep the quote marks "" around every value):
 *    address    - street address, e.g. "100 Example Ave"
 *    city       - city and state, e.g. "Lancaster, PA"
 *    photo      - path to the photo, e.g. "assets/listings/my-photo.jpg"
 *                 (upload the photo into the assets/listings folder first)
 *    size       - e.g. "4,800 SF" or "1.2 acres"
 *    price      - sale price OR lease rate, e.g. "$650,000" or "$14/SF/yr NNN"
 *    status     - e.g. "For Sale", "For Lease", "Under Contract", "Sold"
 *    link       - full web address for more details (flyer, LoopNet,
 *                 Bennett Williams page). Use "" if there is none.
 *    callOffice - true to show the office phone instead of a details link.
 *    listedWith - leave as "" for your own listings. For a listing
 *                 shared with a colleague, put their name, e.g. "Tom",
 *                 and the card will show "Listed with Tom".
 *
 *  TO ADD A LISTING: copy this example, paste it inside the brackets
 *  below (after the last listing's closing brace and comma), and fill it in:
 *
 *    {
 *      address: "100 Example Ave",
 *      city: "Lancaster, PA",
 *      photo: "assets/listings/100-example-ave.jpg",
 *      size: "4,800 SF",
 *      price: "$14/SF/yr NNN",
 *      status: "For Lease",
 *      link: "https://www.example.com/flyer.pdf",
 *      listedWith: ""
 *    },
 *
 *  TO EDIT A LISTING: change the text between the quote marks.
 *
 *  TO REMOVE A LISTING: delete its whole block, from { to }, including
 *  the comma after it.
 *
 *  NO LISTINGS? Leave just the empty brackets:   const LISTINGS = [];
 *  The website will then show "Listings coming soon."
 *
 *  TIPS:
 *   - A comma after the last listing is fine.
 *   - If a value contains a double quote ", put a backslash before it: \"
 *   - If the listings section goes blank after an edit, check for a
 *     missing quote mark, comma or brace.
 *
 * =====================================================================
 */

const LISTINGS = [
  {
    address: "Woods Edge Shopping Center, Space 20",
    city: "100 S Centerville Rd, Lancaster, PA 17601",
    photo: "assets/listings/1-woods-edge-unit-20.jpg",
    size: "1,540 SF retail",
    price: "$23.95/SF/yr NNN",
    status: "For Lease",
    link: "",
    listedWith: "Tom Troccoli & Joshua Miller",
    callOffice: true
  },
  {
    address: "131 Centerville Rd",
    city: "Lancaster, PA 17603",
    photo: "assets/listings/1-131-centerville-rd.jpg",
    size: "4,494 SF office",
    price: "$24.95/SF/yr NNN",
    status: "For Lease",
    link: "",
    listedWith: "Tom Troccoli & Joshua Miller",
    callOffice: true
  },
  {
    address: "1119 Manheim Pike",
    city: "Lancaster, PA 17601",
    photo: "assets/listings/2-1119-manheim-pike.png",
    size: "2,010 SF",
    price: "$375,000",
    status: "Under Contract",
    link: "",
    listedWith: "",
    callOffice: true
  },
  {
    address: "Regency Executive Offices",
    city: "2173 Embassy Dr, Lancaster, PA 17603",
    photo: "assets/listings/1-regency-executive-offices.jpg",
    size: "Furnished office suites",
    price: "From $995/mo",
    status: "For Lease",
    link: "",
    listedWith: "Tom Troccoli",
    callOffice: true,
    spaces: [
      "Suite 158: $32,340/yr",
      "Suite 166-168: $39,000/yr",
      "Suite 251: $13,140/yr",
      "Suite 253: $16,740/yr",
      "Suite 255: $16,740/yr",
      "Suite 259: $11,940/yr",
      "Suite 260: $11,940/yr",
      "Suite 273: $11,940/yr",
      "Suite 274: $13,140/yr",
      "Suite 358: $17,400/yr",
      "Suite 359: $14,340/yr",
      "Suite 372: $17,400/yr",
      "Suite 378: $13,800/yr",
      "4th Floor Suite: $77,500/yr incl. NNN"
    ]
  },
];
