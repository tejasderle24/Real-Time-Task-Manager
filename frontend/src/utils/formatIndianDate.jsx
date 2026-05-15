export const formatIndianDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
};

export const formatTo12Hour = (timeStr) => {
    if (!timeStr) return "";

    const [hours, minutes, seconds] = timeStr.split(":").map(Number);

    const date = new Date();
    date.setHours(hours, minutes, seconds);

    return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });
};