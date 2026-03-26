export function cargarFavicon() {
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = "../assets/favicon.png";
    document.head.appendChild(link);
}