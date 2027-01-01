function isEmpty(value: unknown) {
  return Array.isArray(value) && value.length === 0
}

function patchBlockToJSON(Entry: any) {
  const original = Entry.Block.prototype.toJSON

  Object.defineProperty(Entry.Block.prototype, 'toJSON', {
    configurable: true,
    writable: true,
    value: function (_: unknown) {
      const json: Record<string, unknown> = original.apply(this, arguments)

      try {
        json.id = undefined
        json._backupParams = undefined
        if (json.assemble === true) json.assemble = undefined
        if (json.copyable === true) json.copyable = undefined
        if (json.deletable === 1) json.deletable = undefined
        if (json.emphasized === false) json.emphasized = undefined
        if (json.movable === null) json.movable = undefined
        if (json.readOnly === null) json.readOnly = undefined
        if (isEmpty(json.extensions)) json.extensions = undefined

        json.x ||= undefined
        json.y ||= undefined

        if (Array.isArray(json.params)) {
          if (json.params.every((v) => v == null)) {
            json.params = undefined
          } else {
            while (json.params[json.params.length - 1] == null) {
              json.params.pop()
            }
          }
        }

        if (Array.isArray(json.statements)) {
          if (json.statements.every(isEmpty)) {
            json.statements = undefined
          } else {
            while (isEmpty(json.statements[json.statements.length - 1])) {
              json.statements.pop()
            }
          }
        }
      } catch {}

      return json
    },
  })
}

if ('Entry' in self) {
  patchBlockToJSON(self.Entry)
} else {
  const observer = new MutationObserver(() => {
    if ('Entry' in self) {
      observer.disconnect()
      patchBlockToJSON(self.Entry)
    }
  })

  // Support for XML documents
  if (document.body) {
    observer.observe(document.body, { subtree: true, childList: true })
  }
}
