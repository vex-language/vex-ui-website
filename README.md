# Vex UI website

The website for Vex UI, the UI framework for the [Vex language](https://vexlang.org). Live at https://ui.vexlang.org.

## Checks

Run both checks before every commit:

```sh
npm run check:samples
npx next build && npm run check:links
```

`npm run check:links` reads the built site in `out/` and fails on internal links whose page or `#anchor` doesn't exist. External links are listed but not fetched; add `--quiet` to hide them.

### Code samples

`npm run check:samples` parses every Vex code block in `content/` with `vex fmt -` and lists the ones that don't parse, as `page:line`. It uses the `vex` named by `VEX`, then `../VEX/bin/vex`, then the one on your `PATH`. Reference blocks that list signatures without bodies are marked on the fence and skipped:

````md
```vex declaration
fn padding(amount: float = 16) -> View
```
````
