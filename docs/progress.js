export function emptyProgress() {
    return { lang: 'en', solved: [], completed: [], dates: [], review: [] };
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function stringList(value) {
    if (!Array.isArray(value))
        return null;
    return [...new Set(value.filter((item) => typeof item === 'string'))];
}
export function restoreProgress(raw) {
    if (!isRecord(raw))
        return emptyProgress();
    const solved = stringList(raw.solved), completed = stringList(raw.completed), dates = stringList(raw.dates);
    if (!solved || !completed || !dates)
        return emptyProgress();
    return { lang: 'en', solved, completed, dates, review: stringList(raw.review) ?? [] };
}
export function earnedXP(progress, lessons) {
    return progress.solved.filter(id => lessons.some(l => l.questions.some(q => q.id === id))).length * 10 +
        progress.completed.filter(id => lessons.some(l => l.id === id)).length * 20;
}
export function isMastered(progress, lesson) {
    return lesson.questions.every(q => progress.solved.includes(q.id));
}
export function isUnlocked(progress, lessons, i) {
    const lesson = lessons[i], previous = lessons[i - 1];
    if (!lesson || !Number.isInteger(i) || i < 0)
        return false;
    return i === 0 || (previous !== undefined && (progress.completed.includes(previous.id) || isMastered(progress, previous))) ||
        progress.completed.includes(lesson.id) || lesson.questions.some(q => progress.solved.includes(q.id));
}
export function reviewQueue(progress, lessons) {
    return progress.review.filter(id => progress.solved.includes(id) && lessons.some(l => l.questions.some(q => q.id === id)));
}
