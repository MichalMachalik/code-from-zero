// Typed domain logic. The persisted v1 keys and XP rules stay unchanged.
export type Language = 'en' | 'cs';
export interface Progress {
    lang: Language;
    solved: string[];
    completed: string[];
    dates: string[];
    review: string[];
}
export interface LessonIdentity {
    id: string;
    questions: readonly { id: string }[];
}

export function emptyProgress(): Progress {
    return { lang: 'en', solved: [], completed: [], dates: [], review: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function stringList(value: unknown): string[] | null {
    if (!Array.isArray(value)) return null;
    return [...new Set(value.filter((item): item is string => typeof item === 'string'))];
}
export function restoreProgress(raw: unknown): Progress {
    if (!isRecord(raw)) return emptyProgress();
    const solved = stringList(raw.solved), completed = stringList(raw.completed), dates = stringList(raw.dates);
    if (!solved || !completed || !dates) return emptyProgress();
    return { lang: 'en', solved, completed, dates, review: stringList(raw.review) ?? [] };
}

export function earnedXP(progress: Progress, lessons: readonly LessonIdentity[]): number {
    return progress.solved.filter(id => lessons.some(l => l.questions.some(q => q.id === id))).length * 10 +
        progress.completed.filter(id => lessons.some(l => l.id === id)).length * 20;
}
export function isMastered(progress: Progress, lesson: LessonIdentity): boolean {
    return lesson.questions.every(q => progress.solved.includes(q.id));
}
export function isUnlocked(progress: Progress, lessons: readonly LessonIdentity[], i: number): boolean {
    const lesson = lessons[i], previous = lessons[i - 1];
    if (!lesson || !Number.isInteger(i) || i < 0) return false;
    return i === 0 || (previous !== undefined && (progress.completed.includes(previous.id) || isMastered(progress, previous))) ||
        progress.completed.includes(lesson.id) || lesson.questions.some(q => progress.solved.includes(q.id));
}
export function reviewQueue(progress: Progress, lessons: readonly LessonIdentity[]): string[] {
    return progress.review.filter(id => progress.solved.includes(id) && lessons.some(l => l.questions.some(q => q.id === id)));
}
