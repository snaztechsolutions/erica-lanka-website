/* =========================================================
   ERICA LANKA — SITE SETTINGS
   ========================================================= */
window.ERICA_SETTINGS = {

  /* Management email used by every email button and form */
  email: "ericalanka.official@gmail.com",

  /* Enquiry form delivery.
     The booking form is sent straight to the management inbox through
     FormSubmit (free, no account). The FIRST enquiry triggers a one-time
     "Activate form" email to the address below — open it and click
     ACTIVATE once. Until then (or if the service is ever unavailable)
     the form opens a prefilled email in the visitor's email app instead.
     Set to "" to always use the visitor's email app. */
  formService: "https://formsubmit.co/ajax/ericalanka.official@gmail.com",

  /* Small "Website design by …" credit at the very bottom of every page.
     Leave name "" to hide it. */
  credit: {
    label: "Website design by",
    name: "Snaz Tech Solutions",
    url: "https://snaztechsolutions.com/",
    links: []
  },

  /* Line shown on the homepage */
  reachLine: "Reaching Millions Worldwide",

  /* AUDIENCE FIGURES — add only approved numbers.
     Video views and follower counts are shown separately.
     group    = "views" or "followers"
     value    = e.g. "4M"
     label    = what is counted, e.g. "Video views"
     platform = e.g. "Instagram"
     period   = reporting period or date, e.g. "as of 1 Dec 2026"
     Example:
     { group: "views", value: "4M", label: "Video views", platform: "Instagram", period: "as of 1 Dec 2026" },
  */
  reach: [
  ],

  /* Approved clip of the Rota 94 live performance (YouTube link etc.).
     Leave "" until approved — the "Watch Live Performance" button
     only appears when this is filled in. */
  rota94Clip: "",

  /* Approved official Global Game Connect 2027 artwork.
     Put the file in assets/img/ and write its name here,
     e.g. "ggc-2027.jpg". Leave "" until it is supplied. */
  ggcArtwork: ""
};
