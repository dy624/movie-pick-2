export function formatRuntime(runtime: number | null): string {
  if (runtime === null) {
    return "미정";
  } else {
    return `${Math.floor(runtime / 60)}시간 ${runtime % 60}분`;
  }
}
