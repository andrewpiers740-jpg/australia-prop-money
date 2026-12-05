// WebMCP Client Integration for Australia Prop Money
(function() {
  window.WebMCP = {
    version: "1.0.0",
    search: function(query) {
      return fetch('/api/search/?q=' + encodeURIComponent(query)).then(function(r) { return r.json(); });
    },
    getProducts: function() {
      return fetch('/api/products/').then(function(r) { return r.json(); });
    }
  };
})();
