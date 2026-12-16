# TanStack Router, view transitions and a native dialog

[Open in StackBlitz](https://stackblitz.com/github/oleksandr-danylchenko/tanstack-router-dialog-transitions?file=src%2Froutes%2Findex.tsx) or run `npm install` and `npm run dev` with Node 24. Use Chrome 147+ for both modes.

1. Choose **Document scope**. The blue page fades over the dialog. When the animation finishes, the dialog reappears.
2. Choose **Close and compare**, then **Element scope**. The dialog and backdrop stay visible as the same page fades in.

Both buttons navigate to [the same route](src/routes/terms.tsx). It opens a native dialog in a portal on `document.body`, outside `#app`. The [CSS](src/styles.css) keeps the root static and stretches the incoming page animation to two seconds so the overlap is easy to see.

[The first button](src/routes/index.tsx) uses the router's built-in `viewTransition: true`. The second calls `app.startViewTransition()` around `navigate({ to: '/terms', viewTransition: false })`. This is a workaround for this example, not a router option. The navigation has no async loader.

Adapted from TanStack Router’s [file-based quickstart](https://github.com/TanStack/router/tree/main/examples/react/quickstart-file-based) and [view transitions example](https://github.com/TanStack/router/tree/main/examples/react/view-transitions). See also [Chrome’s explanation of element scope](https://developer.chrome.com/docs/css-ui/view-transitions/element-scoped-view-transitions/#live-demo_1).

Created with AI assistance.
