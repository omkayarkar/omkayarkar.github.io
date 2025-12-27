function loadStock() {
  const stock = document.getElementById("stock").value;
  const iframe = document.getElementById("chart");

  iframe.src =
    "https://s.tradingview.com/widgetembed/?symbol=" +
    stock +
    "&interval=D&theme=dark";
}
