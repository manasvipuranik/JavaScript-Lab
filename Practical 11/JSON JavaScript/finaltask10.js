let products = []; 
function showTable(data, tableId) {
  let table = document.getElementById(tableId);
  table.innerHTML = "<tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th></tr>";
  data.forEach(p => {
    let row = `<tr class="${p.stock < 5 ? 'low-stock' : ''}">
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>${p.price}</td>
                <td>${p.stock}</td>
              </tr>`;
    table.innerHTML += row;
  });console.log("Showing", data.length, "items in", tableId);}
function filterData() {
  let cat = document.getElementById("categoryFilter").value;
  let search = document.getElementById("searchBox").value.toLowerCase();
  let result = products.filter(p => {
    let okCat = (cat === "all" || p.category === cat);
    let okSearch = p.name.toLowerCase().includes(search);
    return okCat && okSearch;});
  showTable(result, "fetchTable");}
fetch("products.json")
  .then(r => r.json())
  .then(data => {
    products = data;
    showTable(products, "fetchTable");
    let cats = [...new Set(products.map(p => p.category))];
    let sel = document.getElementById("categoryFilter");
    cats.forEach(c => {
      let opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);});});
$.getJSON("products.json", function(data) {
  showTable(data, "jqueryTable");});
document.getElementById("categoryFilter").addEventListener("change", filterData);
document.getElementById("searchBox").addEventListener("input", filterData);
