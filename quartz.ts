import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// Explorer: show Projects as a plain link and hide its sub-pages from the sidebar.
// These functions are serialized with toString() and run in the browser, so they must be self-contained.
ExternalPlugin.Explorer({
  filterFn: (node: any) =>
    node.slugSegment !== "tags" && !(node.slugSegments[0] === "projects" && node.slugSegments.length > 1),
  sortFn: (a: any, b: any) => {
    const order = ["index", "experience", "projects", "resume", "contact"]
    const ra = a.slugSegments.length === 1 ? order.indexOf(a.slugSegments[0]) : -1
    const rb = b.slugSegments.length === 1 ? order.indexOf(b.slugSegments[0]) : -1
    const ia = ra === -1 ? order.length : ra
    const ib = rb === -1 ? order.length : rb
    return ia - ib || (a.displayName || "").localeCompare(b.displayName || "")
  },
  mapFn: (node: any) => {
    if (node.slugSegments.length === 1 && node.slugSegments[0] === "projects") node.isFolder = false
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
