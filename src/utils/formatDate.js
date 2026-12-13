export function formatDate(isoString) {
    return new Date(isoString).toLocaleDateString("vi-VN");
}