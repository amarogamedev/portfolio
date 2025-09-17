import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
    theme: {
        tokens: {
            fonts: {
                heading: `'Funnel Display', sans-serif`,
                body: `'Cascadia Mono', monospace`,
            }
        },
    },
})

export const system = createSystem(defaultConfig, config)