import { minifyProject } from './minifier'

function patchExportProject(Entry: any) {
  const original = Entry.exportProject
  Entry.exportProject = function exportProject(...args: unknown[]) {
    return minifyProject(original.apply(this, args))
  }
}

const observer = new MutationObserver(() => {
  if ('Entry' in self) {
    observer.disconnect()
    patchExportProject(self.Entry)
  }
})

// Support for XML documents
if (document.body) {
  observer.observe(document.body, { subtree: true, childList: true })
}
