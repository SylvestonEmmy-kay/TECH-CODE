// function searchSite() {
//   const query = document.getElementById("searchBox").value.toLowerCase();
//   const resultsDiv = document.getElementById("results");

//   // Example dataset (replace with your own content or database)
//   const pages = [
//     { title: "Home", url: "index.html" },
//     { title: "About Us", url: "about.html" },
//     { title: "Contact", url: "contact.html" },
//     { title: "Portfolio", url: "portfolio.html" }
//   ];

//   // Filter results
//   const results = pages.filter(page => page.title.toLowerCase().includes(query));

//   // Display results
//   resultsDiv.innerHTML = results.length
//     ? results.map(r => `<a href="${r.url}">${r.title}</a>`).join("<br>")
//     : "No results found.";
// }

// searchSite()