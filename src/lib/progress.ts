export type Progress = {
  lessons: Record<string, { stars: number }>
  lastLineId?: string
}

const KEY = 'reschess.progress.v3'

export function emptyProgress(): Progress {
  return { lessons: {} }
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Progress
      return { lessons: parsed?.lessons ?? {}, lastLineId: parsed?.lastLineId }
    }
    // migrate the older flat shape
    for (const legacy of ['reschess.progress.v2', 'reschess.progress.v1']) {
      const old = localStorage.getItem(legacy)
      if (old) {
        const parsed = JSON.parse(old) as Record<string, { stars: number }>
        return { lessons: parsed ?? {} }
      }
    }
  } catch {
    /* storage blocked — progress just will not persist */
  }
  return emptyProgress()
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress))
  } catch {
    /* ignore */
  }
}

export function starsFor(progress: Progress, id: string): number {
  return progress.lessons[id]?.stars ?? 0
}
