export function formatContent(content: string | null): string {
    if (content === null) {
        return "";
    }
    if (content.length > 100) {
        return content.slice(0, 100) + "...";
    }
    return content;
}