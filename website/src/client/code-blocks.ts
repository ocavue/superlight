import {
  defineCustomElement,
  defineProps,
  onMount,
  registerCustomElement,
  type HostElement,
} from '@aria-ui/core'

function setupCodeBlocks(host: HostElement): void {
  onMount(host, () => {
    const template = host.querySelector('template')
    if (!template) {
      return
    }
    for (const block of host.querySelectorAll('.code-block')) {
      const copy = document.importNode(template.content, true)
      copy.querySelector('lg-copy-button')?.setAttribute('text', block.textContent)
      block.append(copy)
    }
    template.remove()
  })
}

class CodeBlocksElement extends defineCustomElement(setupCodeBlocks, defineProps({})) {}

registerCustomElement('lg-code-blocks', CodeBlocksElement)
