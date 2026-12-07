function isDictionary(obj: unknown): obj is Record<string, unknown> {
  return typeof obj === 'object' && obj !== null
}

function parseScript(script: unknown) {
  if (!Array.isArray(script)) return
  script.forEach(parseThread)
}

function parseThread(thread: unknown) {
  if (!Array.isArray(thread)) return
  thread.forEach(parseBlock)
}

function parseBlock(block: unknown) {
  if (!isDictionary(block)) return

  block.id = undefined
  block._backupParams = undefined
  if (block.assemble === true) block.assemble = undefined
  if (block.copyable === true) block.copyable = undefined
  if (block.deletable === 1) block.deletable = undefined
  if (block.emphasized === false) block.emphasized = undefined
  if (block.movable === null) block.movable = undefined
  if (block.readOnly === null) block.readOnly = undefined
  if (Array.isArray(block.extensions) && block.extensions.length === 0)
    block.extensions = undefined

  block.x ||= undefined
  block.y ||= undefined

  if (Array.isArray(block.params)) {
    if (block.params.every((v) => v === null)) {
      block.params = undefined
    } else {
      while (block.params[block.params.length - 1] === null) block.params.pop()
      parseThread(block.params)
    }
  }

  if (Array.isArray(block.statements)) {
    if (block.statements.length === 0) {
      block.statements = undefined
    } else {
      parseScript(block.statements)
    }
  }
}

export interface ProjectMinifyOptions {
  /** @default false */
  setScriptToObject?: boolean
}

export function minifyProject(project: any, options: ProjectMinifyOptions = {}) {
  const { setScriptToObject = false } = options

  // Handling the case where Entry.exportProject() returns false
  if (!project) return project

  project.objects.forEach((object: any) => {
    try {
      const script = Array.isArray(object.script)
        ? object.script
        : JSON.parse(object.script)
      parseScript(script)
      object.script = setScriptToObject ? script : JSON.stringify(script)
    } catch {}
  })

  project.functions.forEach((func: any) => {
    try {
      const content = JSON.parse(func.content)
      parseScript(content)
      func.content = JSON.stringify(content)
    } catch {}
  })

  return project
}
